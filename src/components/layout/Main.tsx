type MainProps = {
  children: React.ReactNode;
};

function Main({ children }: MainProps) {
  return (
    <main className='~px-4/16 mx-auto min-h-screen w-full max-w-screen-2xl py-6'>
      {children}
    </main>
  );
}

export { Main };
