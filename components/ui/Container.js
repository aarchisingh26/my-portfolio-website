export default function Container({ as: Tag = "div", className = "", children, ...props }) {
  return (
    <Tag className={`mx-auto w-full max-w-content px-gutter ${className}`} {...props}>
      {children}
    </Tag>
  );
}
