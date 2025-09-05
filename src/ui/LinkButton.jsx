function LinkButton({ children, onClick }) {
  const className = 'text-sm text-blue-500 hover:text-blue-600 hover:underline';

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}

export default LinkButton;
