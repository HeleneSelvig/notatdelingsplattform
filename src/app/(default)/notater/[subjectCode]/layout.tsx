type SubjectsLayoutProps = {
  params: Promise<{ subjectCode: string }>;
  children: React.ReactNode;
};

export default async function SubjectsLayout({
  params,
  children,
}: SubjectsLayoutProps) {
  const { subjectCode } = await params;
  return (
    <>
      <h1 className='text-center'>Notater for {subjectCode}</h1>
      {children}
    </>
  );
}
