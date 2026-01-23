export default {
  title: "Production Docs",
  description: "Production patterns, failures, and improvements — documented.",
  themeConfig: {
    nav: [
      { text: "Home", link: "/" },
      { text: "DevOps", link: "/devops/" },
      { text: "Frontend", link: "/frontend/" },
      { text: "Backend", link: "/Backend/" },
      { text: "Failures", link: "/failures/" }
    ],
    sidebar: {
      "/devops/": [
        {
          text: "DevOps",
          items: [
            { text: "Overview", link: "/devops/" },
            { text: "CI/CD", link: "/devops/ci_cd" }
          ]
        }
      ],
      "/frontend/": [
        {
          text: "Frontend",
          items: [{ text: "Overview", link: "/frontend/" }]
        }
      ],
      "/Backend/": [
        {
          text: "Backend",
          items: [{ text: "Overview", link: "/Backend/" }]
        }
      ],

      "/failures/": [
        {
          text: "Failures",
          items: [{ text: "Overview", link: "/failures/" }]
        }
      ]
    }
  },
}
