type SubjectsLayoutProps = {
  children: React.ReactNode;
};

export default function SubjectsLayout({ children }: SubjectsLayoutProps) {
  return (
    <>
      <h1 className='text-center'>Fagoversikt</h1>
      {children}
    </>
  );
}
