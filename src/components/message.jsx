function Message({ sender, text }) {
  const formatMessageText = (rawText) => {
    if (!rawText) return "";
    let escaped = rawText
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    escaped = escaped.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    escaped = escaped.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="chat-link">$1</a>');

    const lines = escaped.split("\n");
    const formattedHtml = [];
    let inUl = false;
    let inOl = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      const ulMatch = line.match(/^[\*\-]\s+(.*)/);
      const olMatch = line.match(/^(\d+)\.\s+(.*)/);

      if (ulMatch) {
        if (inOl) {
          formattedHtml.push("</ol>");
          inOl = false;
        }
        if (!inUl) {
          formattedHtml.push("<ul>");
          inUl = true;
        }
        formattedHtml.push(`<li>${ulMatch[1]}</li>`);
      } else if (olMatch) {
        if (inUl) {
          formattedHtml.push("</ul>");
          inUl = false;
        }
        if (!inOl) {
          formattedHtml.push("<ol>");
          inOl = true;
        }
        formattedHtml.push(`<li>${olMatch[2]}</li>`);
      } else {
        if (inUl) {
          formattedHtml.push("</ul>");
          inUl = false;
        }
        if (inOl) {
          formattedHtml.push("</ol>");
          inOl = false;
        }
        if (line) {
          formattedHtml.push(`<p>${line}</p>`);
        } else {
          if (i > 0 && i < lines.length - 1 && lines[i-1].trim()) {
            formattedHtml.push('<div class="line-break"></div>');
          }
        }
      }
    }

    if (inUl) formattedHtml.push("</ul>");
    if (inOl) formattedHtml.push("</ol>");

    return formattedHtml.join("");
  };
  const isBot = sender === "bot";

  return (
    <div className={`message-row ${isBot ? "bot-row" : "user-row"}`}>
      <div className="avatar-container">
        {isBot ? (
          <div className="bot-avatar">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
          </div>
        ) : (
          <div className="user-avatar">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
        )}
      </div>
      <div className="message-content">
        <div className="message-sender-name">
          {isBot ? "Compass Assistant" : "You"}
        </div>
        <div 
          className="message-bubble"
          dangerouslySetInnerHTML={{ __html: formatMessageText(text) }}
        />
      </div>
    </div>
  );
}
export default Message;