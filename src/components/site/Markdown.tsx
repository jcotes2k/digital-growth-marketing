import ReactMarkdown from "react-markdown";
import { Link } from "react-router-dom";

export const Markdown = ({ children }: { children: string }) => (
  <div className="prose prose-slate max-w-none dark:prose-invert prose-headings:tracking-tight prose-a:text-primary prose-a:underline">
    <ReactMarkdown
      components={{
        a: ({ href = "", children: label }) => {
          if (href.startsWith("/")) return <Link to={href}>{label}</Link>;
          if (href.startsWith("http")) {
            return (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            );
          }
          return <a href={href}>{label}</a>;
        },
      }}
    >
      {children}
    </ReactMarkdown>
  </div>
);
