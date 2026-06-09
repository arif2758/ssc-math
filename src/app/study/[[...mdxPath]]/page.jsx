import { generateStaticParamsFor, importPage } from "nextra/pages";
import { useMDXComponents as getMDXComponents } from "../../../mdx-components";

export async function generateStaticParams() {
  const params = await generateStaticParamsFor("mdxPath")();
  return params
    .filter((p) => p.mdxPath?.[0] === "study")
    .filter((p) => p.mdxPath?.[1] !== "ssc-math") // Skip ssc-math — too many files
    .map((p) => ({ mdxPath: p.mdxPath.slice(1) }));
}

export async function generateMetadata({ params }) {
  const { mdxPath } = await params;

  try {
    const { metadata } = await importPage(["study", ...(mdxPath || [])]);

    // MDX frontmatter থেকে metadata নিন
    const title = metadata?.title || "MEST School";
    const description = metadata?.description || "Learn with MEST School";
    const keywords = metadata?.keywords || "";

    return {
      title,
      description,
      keywords: keywords.split ? keywords.split(",").map((k) => k.trim()) : [],

      openGraph: {
        title,
        description,
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/study/${mdxPath?.join("/") || ""}`,
        siteName: "MEST School",
        images: [
          {
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/og-mest-school.png`,
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
        locale: "en_BD",
        type: "article",
      },

      twitter: {
        card: "summary_large_image",
        site: "@MESTSchool",
        creator: "@MESTSchool",
        title,
        description,
        images: [`${process.env.NEXT_PUBLIC_BASE_URL}/og-mest-school.png`],
      },

      alternates: {
        canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/study/${mdxPath?.join("/") || ""}`,
        languages: {
          "x-default": `${process.env.NEXT_PUBLIC_BASE_URL}/study/${mdxPath?.join("/") || ""}`,
          en: `${process.env.NEXT_PUBLIC_BASE_URL}/study/${mdxPath?.join("/") || ""}`,
          bn: `${process.env.NEXT_PUBLIC_BASE_URL}/study/${mdxPath?.join("/") || ""}`,
        },
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    // Fallback metadata
    return {
      title: "MEST School",
      description: "Learn with MEST School",
    };
  }
}

const Wrapper = getMDXComponents().wrapper;

export default async function Page(props) {
  const params = await props.params;
  const {
    default: MDXContent,
    toc,
    metadata,
    sourceCode,
  } = await importPage(["study", ...(params.mdxPath || [])]);

  return (
    <Wrapper toc={toc} metadata={metadata} sourceCode={sourceCode}>
      <MDXContent {...props} params={params} />
    </Wrapper>
  );
}