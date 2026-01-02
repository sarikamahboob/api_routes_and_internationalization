import { getDictionary } from "./dictionaries/dictionaries";

export default async function Home({ params: { lang } }) {
  const dictionary = await getDictionary(lang);
  return (
    <div>
      <h1>Home</h1>
      <a href={`/${lang}/about`}>{dictionary.about}</a>
    </div>
  );
}
