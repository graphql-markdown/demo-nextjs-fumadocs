import { source } from '@/lib/source';
import {
  DocsPage,
  DocsBody,
  DocsDescription,
  DocsTitle,
} from 'fumadocs-ui/layouts/notebook/page';
import { notFound } from 'next/navigation';
import defaultMdxComponents, { createRelativeLink } from 'fumadocs-ui/mdx';

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDXContent, toc: fullToc } = await page.data.load();

  const toc = fullToc.filter((node) => node.depth === 3);

  return (
    <DocsPage toc={toc} full={page.data.full} footer={{enabled: false}} breadcrumb={{includePage: true}} tableOfContentPopover={{enabled: true}}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDXContent
          components={{
            ...defaultMdxComponents,
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
            // you can add other MDX components here
          }}
          suppressHydrationWarning={true} // suppress hydration mismatch warning (https://nextjs.org/docs/messages/react-hydration-error)
        />
      </DocsBody>
      <p className="mt-12 border-t pt-4 text-center text-sm text-fd-muted-foreground">
        Generated with{' '}
        <a href="https://graphql-markdown.dev" className="text-fd-primary hover:underline">
          GraphQL-Markdown
        </a>
        {' · '}
        <a
          href="https://github.com/graphql-markdown/graphql-markdown"
          className="text-fd-primary hover:underline"
        >
          ⭐ Star on GitHub
        </a>
      </p>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
