export const blogQuery = `
  query BlogPosts {
    posts(stage: PUBLISHED, first: 100, orderBy: published_date_DESC) {
      slug
      title
      seoTitle
      excerpt
      metaDescription
      readingMinutes
      body { raw }
      cover { url }
      published_date
      tag
      author {
        slug
        name
        role
        avatar { url }
      }
    }
  }
`;
