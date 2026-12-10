export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로. 비워두면 이름 첫 글자로 표시됩니다. */
  image?: string;
  links: LinkItem[];
};

// 내 정보와 링크는 여기서 수정하세요.
// TODO: 아래는 보여주기용 더미값입니다. 실제 내용으로 교체하세요.
export const profile: Profile = {
  name: "박철언",
  bio: "Photo Engineer",
  image: "/profile-placeholder.svg",
  links: [
    {
      id: "github",
      title: "GitHub",
      url: "https://github.com/",
      description: "github.com/username",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      url: "https://www.linkedin.com/",
      description: "linkedin.com/in/username",
    },
    {
      id: "blog",
      title: "Blog",
      url: "https://example.com/",
      description: "blog.example.com",
    },
  ],
};
