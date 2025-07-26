import { Helmet } from 'react-helmet-async';

interface SimpleSEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
}

export default function SimpleSEOHead({ title, description, keywords }: SimpleSEOHeadProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}