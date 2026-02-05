import React from "react";

const Chat = () => {
  return <div>Chat Page</div>;
};

export default Chat;


// import React, { useState } from "react";

// const Chat = () => {
//   const [messages, setMessages] = useState([]);
//   const [text, setText] = useState("");

//   const handleSend = () => {
//     if (text.trim() === "") return;

//     const newMessage = {
//       id: Date.now(),
//       content: text,
//       sender: "me",
//     };

//     setMessages([...messages, newMessage]);
//     setText("");
//   };

//   return (
//     <div style={styles.container}>
//       <h2>Chat</h2>

//       {/* Messages area */}
//       <div style={styles.chatBox}>
//         {messages.length === 0 ? (
//           <p style={{ color: "#777" }}>No messages yet</p>
//         ) : (
//           messages.map((msg) => (
//             <div key={msg.id} style={styles.message}>
//               {msg.content}
//             </div>
//           ))
//         )}
//       </div>

//       {/* Input area */}
//       <div style={styles.inputBox}>
//         <input
//           type="text"
//           placeholder="Type a message..."
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           style={styles.input}
//         />
//         <button onClick={handleSend} style={styles.button}>
//           Send
//         </button>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     maxWidth: "500px",
//     margin: "20px auto",
//     padding: "10px",
//     border: "1px solid #ccc",
//     borderRadius: "8px",
//   },
//   chatBox: {
//     height: "300px",
//     overflowY: "auto",
//     border: "1px solid #ddd",
//     padding: "10px",
//     marginBottom: "10px",
//   },
//   message: {
//     padding: "6px 10px",
//     marginBottom: "6px",
//     background: "#e1f5fe",
//     borderRadius: "4px",
//   },
//   inputBox: {
//     display: "flex",
//     gap: "8px",
//   },
//   input: {
//     flex: 1,
//     padding: "8px",
//   },
//   button: {
//     padding: "8px 12px",
//     cursor: "pointer",
//   },
// };

// export default Chat;
