import React, { createContext, useContext, useState } from 'react';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [subject, setSubject] = useState('DSA');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [history, setHistory] = useState([
    { id: 1, question: 'What is a Binary Search Tree?', answer: 'A Binary Search Tree (BST) is a hierarchical data structure...', time: '2 mins ago' },
    { id: 2, question: 'Explain Normalization in DBMS', answer: 'Normalization is the process of organizing data in a database...', time: '1 hour ago' },
    { id: 3, question: 'Difference between TCP and UDP', answer: 'TCP is connection-oriented while UDP is connectionless...', time: 'Yesterday' },
    { id: 4, question: 'What is Virtual Memory?', answer: 'Virtual memory is a memory management capability of an OS...', time: 'Yesterday' },
    { id: 5, question: 'Chain Rule in Calculus', answer: 'The chain rule is a formula to compute the derivative of a composite function...', time: '2 days ago' }
  ]);
  const [currentResponse, setCurrentResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const subjects = ['DSA', 'DBMS', 'CN', 'OS', 'Maths'];
  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];
  const modes = ['exam', 'code', 'debug', 'project'];
  const [mode, setMode] = useState(null);

  const generateMockResponse = (query, subjectValue, mode) => {
    const timestamp = new Date().toLocaleTimeString();
    let detectedMode = mode;
    let cleanQuery = query;

    if (query.toLowerCase().startsWith('/exam')) {
      detectedMode = 'Exam Mode';
      cleanQuery = query.replace('/exam', '').trim();
    } else if (query.toLowerCase().startsWith('/code')) {
      detectedMode = 'Coding Mode';
      cleanQuery = query.replace('/code', '').trim();
    } else if (query.toLowerCase().startsWith('/debug')) {
      detectedMode = 'Debug Mode';
      cleanQuery = query.replace('/debug', '').trim();
    } else if (query.toLowerCase().startsWith('/project')) {
      detectedMode = 'Project Guide Mode';
      cleanQuery = query.replace('/project', '').trim();
    } else {
      detectedMode = 'Tutor Mode';
    }

    let responseContent = '';

    switch (detectedMode) {
      case 'Exam Mode':
        responseContent = `**Topic:** ${cleanQuery || subjectValue}

**Definition:**
A concise definition of the concept suitable for exam answers.

**Key Points:**
1. **Core Concept:** Explanation of the primary mechanism.
2. **Advantage:** Why this is used (e.g., efficiency, scalability).
3. **Disadvantage:** Any trade-offs or limitations.
4. **Example:** A brief real-world or theoretical example.

**Diagram Description:**
[Visual representation would go here, e.g., Flowchart showing process A to B]`;
        break;

      case 'Coding Mode':
        responseContent = `Here is the implementation for **${cleanQuery || subjectValue}**:

\`\`\`javascript
// Implementation of ${cleanQuery || subjectValue}
function exampleFunction() {
  // 1. Initialize variables
  const data = [];
  
  // 2. Process logic
  if (data.length === 0) {
    return "No data found";
  }
  
  return data;
}
\`\`\`

**Logic Explanation:**
*   **Step 1:** We define the function structure.
*   **Step 2:** Variables are initialized to store state.
*   **Step 3:** The core logic processes the input.
*   **Step 4:** Result is returned to the caller.`;
        break;

      case 'Debug Mode':
        responseContent = `**Issue Identified:**
Based on the query "${cleanQuery}", the error likely stems from an unhandled state or type mismatch.

**Why it happened:**
The variable was accessed before it was defined, or the data type expected was different from what was received.

**Corrected Code:**
\`\`\`javascript
// Fixed version with safety checks
if (variable && typeof variable === 'string') {
  console.log(variable.toUpperCase());
} else {
  console.error("Invalid input");
}
\`\`\`

**Prevention:**
Always validate inputs and use optional chaining (?.) where appropriate.`;
        break;

      case 'Project Guide Mode':
        responseContent = `**Project Guide: ${cleanQuery || subjectValue}**

**1. Architecture & Flow:**
*   **Frontend:** React (UI/UX)
*   **Backend:** Node.js/Express (API)
*   **Database:** MongoDB (Data Storage)

**2. Key Features:**
*   User Authentication (Login/Signup)
*   Core Functionality (CRUD operations)
*   Dashboard/Analytics view

**3. Implementation Steps:**
1.  **Setup:** Initialize repo and install dependencies.
2.  **API Design:** Define endpoints for ${cleanQuery}.
3.  **UI Components:** Build responsive cards and forms.
4.  **Integration:** Connect frontend to backend.

**4. Pro Tip:**
Start with a generic MVP (Minimum Viable Product) before adding complex features like real-time updates.`;
        break;

      case 'Tutor Mode':
      default:
        responseContent = `Hello! I'd be happy to explain **${cleanQuery || subjectValue}** to you.

**Introduction:**
${cleanQuery || subjectValue} is a fundamental concept in ${subjectValue}. Think of it like a library system where books are organized for easy retrieval.

**Step-by-Step Explanation:**
1.  **The Basics:** It starts with understanding the core unit.
2.  **The Process:** How data moves or changes state.
3.  **The Result:** What you get after the process is complete.

**Simple Example:**
Imagine you are sorting a deck of cards. You pick one and place it in the right spot. This is similar to how insertion sort works.

**Summary:**
In short, it helps optimize performance and structure data efficiently.`;
        break;
    }

    return {
      id: Date.now(),
      question: query,
      answer: responseContent,
      time: 'Just now',
      mode: detectedMode
    };
  };

  const sendMessage = (query) => {
    if (!query.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const mockResponse = generateMockResponse(query, subject, mode);
      setCurrentResponse(mockResponse);
      setHistory(prev => [mockResponse, ...prev.slice(0, 4)]);
      setLoading(false);
    }, 1500);
  };

  const value = {
    subject,
    setSubject,
    difficulty,
    setDifficulty,
    subjects,
    difficulties,
    modes,
    mode,
    setMode,
    history,
    currentResponse,
    setCurrentResponse,
    loading,
    sendMessage
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);

export default ChatContext;

