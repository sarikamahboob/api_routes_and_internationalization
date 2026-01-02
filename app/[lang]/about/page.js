import { getDictionary } from "../dictionaries/dictionaries";

const About = async ({ params: { lang } }) => {
  const dictionary = await getDictionary(lang);
  return <div>About {dictionary.about}</div>;
};

export default About;
