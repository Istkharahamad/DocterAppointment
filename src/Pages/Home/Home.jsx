import Banner from "../../Components/Banner/Banner";
import Header from "../../Components/Header/Header";
import Speciality from "../../Components/Speciality/Speciality";
import TopDocter from "../../Components/TopDocter/TopDocter";
import AiRanking from "../../Components/AiRanking/AiRanking";

const Home = () => {
  return (
    <div>
      <Header />
      <Speciality />
      <AiRanking />
      <TopDocter />
      <Banner />
    </div>
  );
};

export default Home;
