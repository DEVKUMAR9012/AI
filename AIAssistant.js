import React, { useState, useContext, useRef, useEffect } from 'react';
import { Send, Bot, Loader, Sparkles, Copy, ThumbsUp, ThumbsDown, RefreshCw, X, Maximize2, Minimize2 } from 'lucide-react';
import { ToastContext } from '../context/ToastContext';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';

const AIAssistant = () => {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [currentStream, setCurrentStream] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [selectedModel, setSelectedModel] = useState('deepseek-chat');
  const { error: showError, info, success } = useContext(ToastContext);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const streamController = useRef(null);

  // Models configuration
  const models = [
    { id: 'deepseek-chat', name: 'DEV Chat', description: 'General purpose conversations' },
    { id: 'deepseek-coder', name: 'DEV Coder', description: 'Code generation and debugging' },
    { id: 'deepseek-reasoning', name: 'DEV Reasoning', description: 'Complex problem solving' },
  ];

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [question]);

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, currentStream]);

  // Load conversation history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('aiConversationHistory');
    if (savedHistory) {
      try {
        setConversationHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Failed to load conversation history:', error);
      }
    }
  }, []);

  const saveConversationToHistory = (messagesToSave) => {
    if (messagesToSave.length === 0) return;

    const conversation = {
      id: Date.now(),
      title: messagesToSave[0].content.substring(0, 50) + '...',
      timestamp: new Date().toISOString(),
      model: selectedModel,
      messages: messagesToSave,
      messageCount: messagesToSave.length,
    };

    setConversationHistory(prev => {
      const updatedHistory = [conversation, ...prev.slice(0, 9)];
      localStorage.setItem('aiConversationHistory', JSON.stringify(updatedHistory));
      return updatedHistory;
    });
  };

  const handleStreamResponse = async (reader, baseMessages) => {
    const decoder = new TextDecoder();
    let accumulatedText = '';
    
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') {
              break;
            }
            
            try {
              const parsed = JSON.parse(data);
              if (parsed.choices?.[0]?.delta?.content) {
                accumulatedText += parsed.choices[0].delta.content;
                setCurrentStream(accumulatedText);
              }
            } catch (e) {
              console.error('Error parsing stream data:', e);
            }
          }
        }
      }
    } catch (error) {
      console.error('Stream reading error:', error);
    } finally {
      setStreaming(false);
      setCurrentStream('');
      
      if (accumulatedText) {
        const newMessage = {
          id: Date.now(),
          role: 'assistant',
          content: accumulatedText,
          timestamp: new Date().toISOString(),
          model: selectedModel,
          feedback: null
        };

        const updatedMessages = [...baseMessages, newMessage];
        setMessages(updatedMessages);
        saveConversationToHistory(updatedMessages);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) {
      info('Please enter a question first');
      return;
    }

    // Abort any ongoing stream
    if (streamController.current) {
      streamController.current.abort();
    }

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: question,
      timestamp: new Date().toISOString(),
      model: selectedModel
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setQuestion('');
    setLoading(true);
    setStreaming(true);

    try {
      const controller = new AbortController();
      streamController.current = controller;

      const response = await fetch('http://localhost:5000/api/ai-help/stream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          question,
          model: selectedModel,
          history: updatedMessages.slice(-5)
        }),
        signal: controller.signal
      });

      if (!response.ok) throw new Error('Network response was not ok');
      if (!response.body) throw new Error('No response body');

      const reader = response.body.getReader();
      await handleStreamResponse(reader, updatedMessages);

    } catch (error) {
      if (error.name !== 'AbortError') {
        const errorMsg = 'Sorry, I encountered an error. Please try again.';
        showError(errorMsg);
        
        const errorMessage = {
          id: Date.now(),
          role: 'assistant',
          content: errorMsg,
          timestamp: new Date().toISOString(),
          model: selectedModel,
          isError: true
        };
        
        setMessages(prev => [...prev, errorMessage]);
      }
    } finally {
      setLoading(false);
      setStreaming(false);
      streamController.current = null;
    }
  };

  const handleFeedback = (messageId, isPositive) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, feedback: isPositive ? 'positive' : 'negative' }
        : msg
    ));
    
    success(`Feedback ${isPositive ? 'submitted' : 'recorded'}!`);
  };

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      success('Copied to clipboard!');
    } catch (error) {
      showError('Failed to copy');
    }
  };

  const handleClearConversation = () => {
    if (messages.length > 0) {
      saveConversationToHistory(messages);
    }
    setMessages([]);
    setCurrentStream('');
    info('Conversation cleared');
  };

  const handleLoadConversation = (conversation) => {
    if (streamController.current) {
      streamController.current.abort();
      streamController.current = null;
    }
    setStreaming(false);
    setCurrentStream('');
    setMessages(conversation.messages);
    success(`Loaded conversation from ${new Date(conversation.timestamp).toLocaleDateString()}`);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (question.trim() && !loading) {
        handleSubmit(e);
      }
    }
  };

  const handleRegenerate = async (lastUserMessage) => {
    setQuestion(lastUserMessage.content);
    setTimeout(() => {
      const fakeEvent = { preventDefault: () => {} };
      handleSubmit(fakeEvent);
    }, 100);
  };

  const handleAbortStream = () => {
    if (streamController.current) {
      streamController.current.abort();
      streamController.current = null;
    }
    setStreaming(false);
    setCurrentStream('');
  };

  // Markdown component with syntax highlighting
  const CodeBlock = ({ node, inline, className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className || '');
    const language = match ? match[1] : '';

    if (inline) {
      return (
        <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
          {children}
        </code>
      );
    }

    return (
      <div className="relative group">
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => handleCopy(String(children))}
            className="bg-gray-800 hover:bg-gray-700 text-gray-200 p-1.5 rounded text-xs font-medium transition-colors"
          >
            <Copy className="w-3 h-3" />
          </button>
        </div>
        <SyntaxHighlighter
          style={vscDarkPlus}
          language={language}
          PreTag="div"
          className="rounded-lg !mt-0 !mb-4"
          {...props}
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      </div>
    );
  };

  const MessageBubble = ({ message }) => (
    <div className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
      {message.role === 'assistant' && (
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 mt-1 shadow-sm">
          <Bot className="w-4 h-4 text-white" />
        </div>
      )}
      
      <div className={`flex-1 max-w-3xl ${message.role === 'user' ? 'order-1' : 'order-2'}`}>
        <div className={`rounded-2xl px-4 py-3 ${message.role === 'user' 
          ? 'bg-blue-500 text-white rounded-br-none' 
          : message.isError
          ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50'
          : 'bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 rounded-bl-none'
        }`}>
          {message.role === 'user' ? (
            <p className="text-[15px] leading-relaxed">{message.content}</p>
          ) : message.isError ? (
            <p className="text-[15px] leading-relaxed text-red-600 dark:text-red-400">{message.content}</p>
          ) : (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <Markdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code: CodeBlock,
                  p: ({ children }) => <p className="text-[15px] leading-relaxed mb-3 last:mb-0">{children}</p>,
                  ul: ({ children }) => <ul className="mb-3 space-y-1 pl-5 list-disc">{children}</ul>,
                  ol: ({ children }) => <ol className="mb-3 space-y-1 pl-5 list-decimal">{children}</ol>,
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-blue-500 pl-4 italic my-3 text-gray-600 dark:text-gray-300">
                      {children}
                    </blockquote>
                  ),
                  table: ({ children }) => (
                    <div className="overflow-x-auto my-3">
                      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        {children}
                      </table>
                    </div>
                  ),
                }}
              >
                {message.content}
              </Markdown>
            </div>
          )}
        </div>
        
        <div className="flex items-center justify-between mt-2 px-1">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          
          {message.role === 'assistant' && !message.isError && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(message.content)}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                title="Copy"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              
              <button
                onClick={() => handleFeedback(message.id, true)}
                className={`p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors ${
                  message.feedback === 'positive'
                    ? 'text-green-500'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
                title="Good response"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
              </button>
              
              <button
                onClick={() => handleFeedback(message.id, false)}
                className={`p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors ${
                  message.feedback === 'negative'
                    ? 'text-red-500'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
                title="Bad response"
              >
                <ThumbsDown className="w-3.5 h-3.5" />
              </button>
              
              {message.role === 'assistant' && messages[messages.length - 1]?.id === message.id && (
                <button
                  onClick={() => handleRegenerate(messages[messages.length - 2])}
                  className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  title="Regenerate response"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      
      {message.role === 'user' && (
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center flex-shrink-0 mt-1 shadow-sm order-3">
          <span className="text-xs font-semibold text-white">You</span>
        </div>
      )}
    </div>
  );

  return (
    <div className={`bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 shadow-sm rounded-2xl flex flex-col ${
      isExpanded ? 'fixed inset-4 z-50' : 'h-full'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">DEV AI</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="text-xs bg-white/50 dark:bg-gray-800/50 border border-gray-200/60 dark:border-gray-700/60 rounded-lg px-2 py-1 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {models.map(model => (
                  <option key={model.id} value={model.id}>
                    {model.name}
                  </option>
                ))}
              </select>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {models.find(m => m.id === selectedModel)?.description}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleClearConversation}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            disabled={messages.length === 0 && !currentStream}
            title="Clear conversation"
          >
            <X className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            title={isExpanded ? 'Minimize' : 'Maximize'}
          >
            {isExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Conversation History Sidebar */}
      {conversationHistory.length > 0 && (
        <div className="hidden md:block absolute left-0 top-0 bottom-0 w-64 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-r border-gray-200/50 dark:border-gray-700/50 p-4 overflow-y-auto">
          <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">Conversation History</h4>
          <div className="space-y-2">
            {conversationHistory.map(conv => (
              <button
                key={conv.id}
                onClick={() => handleLoadConversation(conv)}
                className="w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors border border-gray-200/50 dark:border-gray-700/50"
              >
                <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{conv.title}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {conv.model.split('-')[1]}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(conv.timestamp).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {conv.messageCount} messages
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages Container */}
      <div className={`flex-1 overflow-y-auto p-4 ${conversationHistory.length > 0 ? 'md:ml-64' : ''}`}>
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-2xl flex items-center justify-center mb-6">
              <Sparkles className="w-10 h-10 text-blue-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Welcome to DEV AI</h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mb-8">
              I'm here to help you with your studies. Ask me anything about your notes, homework, or concepts you're struggling with.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl w-full">
              {[
                "Explain quantum physics basics",
                "Help me solve this math problem: 2x + 5 = 15",
                "What are the main themes in Shakespeare's Macbeth?",
                "How does photosynthesis work?",
                "Can you help me debug this JavaScript code?",
                "What's the difference between mitosis and meiosis?"
              ].map((example, index) => (
                <button
                  key={index}
                  onClick={() => setQuestion(example)}
                  className="p-3 text-left bg-white/50 dark:bg-gray-800/50 border border-gray-200/60 dark:border-gray-700/60 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-700 dark:text-gray-300"
                >
                  <span className="text-sm">{example}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {messages.map(message => (
              <MessageBubble key={message.id} message={message} />
            ))}
            
            {streaming && currentStream && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 mt-1 shadow-sm">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <div className="rounded-2xl px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700/50 rounded-bl-none">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                    <Markdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        code: CodeBlock,
                        p: ({ children }) => <p className="text-[15px] leading-relaxed mb-3 last:mb-0">{children}</p>,
                      }}
                    >
                      {currentStream}
                    </Markdown>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200/50 dark:border-gray-700/50 p-4">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask DEV anything..."
                className="w-full px-4 py-3.5 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/60 dark:border-gray-700/60 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 resize-none text-[15px] hover:border-gray-300 dark:hover:border-gray-600 pr-12"
                rows="1"
                disabled={loading || streaming}
                aria-label="AI question input"
              />
              <div className="absolute right-3 top-3.5 flex items-center gap-2">
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {question.length}/2000
                </span>
                <button
                  type="button"
                  onClick={() => setQuestion('')}
                  className="p-1 hover:bg-gray-200/50 dark:hover:bg-gray-700/50 rounded transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-2">
              <button
                type="submit"
                disabled={loading || streaming || !question.trim()}
                className="w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:scale-105 active:scale-95 flex items-center justify-center relative overflow-hidden group"
              >
                <span className="relative z-10">
                  {loading || streaming ? (
                    <Loader className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </span>
                <span className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </button>
              {streaming && (
                <button
                  type="button"
                  onClick={handleAbortStream}
                  className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  Stop
                </button>
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-4">
              <span>Press Enter to send • Shift + Enter for new line</span>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearConversation}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  Clear chat
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3" />
              <span>Powered by DEV AI</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AIAssistant;
