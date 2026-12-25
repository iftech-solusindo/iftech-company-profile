export function projectType(type: string | null, isID: boolean) {
  return type === "GOVERNMENT"
    ? {
        label: isID ? "Pemerintahan" : "Government",
        picture: "/main/project-government.svg",
      }
    : { label: "Software", picture: "/main/solution-custom-software.svg" };
}
