const SignInPage = async ({
  params,
}: {
  params: Promise<{ 'sign-in'?: string[] }>;
}) => {
  const { 'sign-in': segments } = await params;
  const secondSegment = segments?.[1];

  return <div>SignInPage :{secondSegment}</div>;
};
export default SignInPage;
