export const teamQuery = `
  query TeamAuthors {
    authors(stage: PUBLISHED, first: 100, orderBy: sortOrder_ASC) {
      slug
      name
      role
      avatar { url }
      bio
      skills
      available
      sortOrder
      experiences(orderBy: sortOrder_ASC) {
        id
        period
        company
        role
        sortOrder
      }
    }
  }
`;
