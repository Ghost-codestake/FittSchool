export default function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-container px-6 ${className}`}>{children}</div>;
}
