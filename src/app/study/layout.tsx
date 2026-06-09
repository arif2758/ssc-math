import {  Layout } from "nextra-theme-docs";
import { Search } from "nextra/components";
import type { Metadata } from "next";

import { getPageMap } from "nextra/page-map";
import "@/styles/study.css";
import StudyNavbar from "@/components/StudyNavbar";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "MEST - Math, English, Science & Technology Learning Platform",
    description:
      "MEST School offers Math, English, Science & Technology learning with documentation, courses, and digital products like PDFs, templates, and components. Empower your education today.",
  };
}

const search = (
  <Search
    key="study-search"
    errorText="Search index failed to load."
    placeholder="Search documentation..."
  />
);

export default async function StudyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const enPageMap = await getPageMap("/study");

  return (
    <div className="study-container">
      <Layout
        search={search}
        sidebar={{ defaultMenuCollapseLevel: 1 }}
        navbar={<StudyNavbar key="study-navbar" />}
        pageMap={enPageMap}
        feedback={{ content: null }}
        editLink={null}
       
        
      >
        {children}
        
      </Layout>
    </div>
  );
}