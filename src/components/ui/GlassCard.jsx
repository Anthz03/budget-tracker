export default function GlassCard({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`glass p-5 ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
