type Props = {
  children: React.ReactNode;
};

const LoginLayout = ({ children }: Props) => {
  return (
    <div className="min-w-screen min-h-screen bg-primary-brand">
      <div className="w-full h-full flex flex-col lg:flex-row">{children}</div>
    </div>
  );
};

export { LoginLayout };
