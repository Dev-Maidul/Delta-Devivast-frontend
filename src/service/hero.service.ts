export const getHeroData = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/hero/33d3190f-3484-4e8c-9855-d872d139e1ac`,
    {
      cache: 'no-store', // always fresh data
    },
  );

  if (!res.ok) {
    throw new Error('Failed to fetch hero data');
  }

  return res.json();
};
