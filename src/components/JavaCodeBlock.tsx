import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const JAVA_KEYWORDS = new Set([
  'public', 'private', 'protected', 'class', 'static', 'final', 'void',
  'int', 'double', 'float', 'long', 'short', 'byte', 'boolean', 'char',
  'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break',
  'continue', 'return', 'new', 'this', 'extends', 'implements', 'import',
  'package', 'try', 'catch', 'throw', 'throws', 'enum', 'true', 'false', 'null'
]);

const JAVA_TYPES = new Set([
  'String', 'Scanner', 'System', 'Math', 'Integer', 'Double', 'Float', 'Long',
  'Short', 'Byte', 'Boolean', 'Character', 'Object', 'Exception', 'IOException',
  'FileNotFoundException', 'InputMismatchException', 'StringBuilder', 'ArrayList',
  'LinkedList', 'HashSet', 'TreeSet', 'Set', 'List', 'Map', 'HashMap', 'TreeMap',
  'Stack', 'Queue', 'Arrays', 'File', 'PrintWriter', 'FileReader', 'BufferedReader',
  'FileWriter', 'BufferedWriter', 'FileOutputStream', 'ObjectOutputStream',
  'FileInputStream', 'ObjectInputStream', 'JFrame', 'JPanel', 'Graphics', 'Color',
  'BorderLayout', 'Dimension', 'Font', 'BufferedImage', 'ImageIO', 'Thread',
  'BankAccount', 'Baby', 'Employee', 'Car', 'Student', 'Weekday', 'Level'
]);

interface Token {
  type: 'plain' | 'kw' | 'type' | 'str' | 'num' | 'cmt' | 'ann';
  value: string;
}

function tokenizeJava(code: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const n = code.length;

  while (i < n) {
    // Line comment
    if (code[i] === '/' && code[i + 1] === '/') {
      const start = i;
      while (i < n && code[i] !== '\n') i++;
      tokens.push({ type: 'cmt', value: code.slice(start, i) });
      continue;
    }
    // Block comment
    if (code[i] === '/' && code[i + 1] === '*') {
      const start = i;
      i += 2;
      while (i < n && !(code[i] === '*' && code[i + 1] === '/')) i++;
      i = Math.min(n, i + 2);
      tokens.push({ type: 'cmt', value: code.slice(start, i) });
      continue;
    }
    // String or char literal
    if (code[i] === '"' || code[i] === "'") {
      const quote = code[i];
      const start = i;
      i++;
      while (i < n && code[i] !== quote) {
        if (code[i] === '\\' && i + 1 < n) i += 2;
        else i++;
      }
      if (i < n) i++;
      tokens.push({ type: 'str', value: code.slice(start, i) });
      continue;
    }
    // Annotation
    if (code[i] === '@' && i + 1 < n && /[A-Za-z]/.test(code[i + 1])) {
      const start = i;
      i++;
      while (i < n && /[A-Za-z0-9_]/.test(code[i])) i++;
      tokens.push({ type: 'ann', value: code.slice(start, i) });
      continue;
    }
    // Number
    if (/[0-9]/.test(code[i]) && (i === 0 || !/[A-Za-z0-9_$]/.test(code[i - 1]))) {
      const start = i;
      while (i < n && /[0-9.fFlL]/.test(code[i])) i++;
      tokens.push({ type: 'num', value: code.slice(start, i) });
      continue;
    }
    // Identifier / keyword / type
    if (/[A-Za-z_$]/.test(code[i])) {
      const start = i;
      while (i < n && /[A-Za-z0-9_$]/.test(code[i])) i++;
      const word = code.slice(start, i);
      if (JAVA_KEYWORDS.has(word)) {
        tokens.push({ type: 'kw', value: word });
      } else if (JAVA_TYPES.has(word)) {
        tokens.push({ type: 'type', value: word });
      } else {
        tokens.push({ type: 'plain', value: word });
      }
      continue;
    }
    // Plain punctuation/whitespace
    const start = i;
    i++;
    while (
      i < n &&
      code[i] !== '/' &&
      code[i] !== '"' &&
      code[i] !== "'" &&
      code[i] !== '@' &&
      !/[A-Za-z0-9_$]/.test(code[i])
    ) {
      i++;
    }
    tokens.push({ type: 'plain', value: code.slice(start, i) });
  }
  return tokens;
}

interface JavaCodeBlockProps {
  code: string;
  title?: string;
}

export const JavaCodeBlock: React.FC<JavaCodeBlockProps> = ({ code, title }) => {
  const [copied, setCopied] = useState(false);
  const tokens = tokenizeJava(code);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    });
  };

  return (
    <div className="code-wrap">
      <div className="code-head">
        <span>{title || 'Java'}</span>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            background: 'transparent',
            border: 'none',
            color: copied ? '#10b981' : '#9ca3af',
            cursor: 'pointer',
            fontSize: 11.5,
            padding: 0
          }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Đã copy' : 'Copy'}
        </button>
      </div>
      <pre className="code-body">
        <code>
          {tokens.map((t, idx) =>
            t.type === 'plain' ? (
              <React.Fragment key={idx}>{t.value}</React.Fragment>
            ) : (
              <span key={idx} className={`tok-${t.type}`}>
                {t.value}
              </span>
            )
          )}
        </code>
      </pre>
    </div>
  );
};
