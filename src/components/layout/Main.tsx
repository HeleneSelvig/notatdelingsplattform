type MainProps = {
  children: React.ReactNode;
};

function Main({ children }: MainProps) {
  return (
    <main className='px-16 py-6 mx-auto min-h-[calc(100vh-7rem)] max-w-screen-2xl'>
      {children}
    </main>
  );
}

export { Main };
