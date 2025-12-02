import Banner from "@/components/Banner/Banner";
import Client from "@/components/client/Client";
import Navbar from "@/components/navbar/Navbar";
import Services from "@/components/services/Services";
import Research from "@/components/research/Research";
import Image from "next/image";
import Innovation from "@/components/innovation/Innovation";
import Deliver from "@/components/delivered/Deliver";
import Workflow from "@/components/workflow/Workflow";
import RecentProject from "@/components/RecentProject/RecentProject";
import Morempathy from "@/components/morempathy/Morempathy";
import Testimony from "@/components/testimony/Testimony";
import ConsultExperts from "@/components/consultExperts/ConsultExperts";
// import Form from "@/components/Form/Form";
import Footer from "@/components/Footer/Footer";
import Form1 from "@/components/Form/Form1";
import Form from "@/components/cursor/Form";


export default function Home() {
  return (
    <div>
       <Navbar />
      <Banner />
      <Client />
      <Services />
      <Research />
      <Innovation />
      <Deliver />
      <Workflow />
      <RecentProject />
      <Morempathy />
      <Testimony /> 
       <ConsultExperts />
       <Form1/>
      {/* <Form />  */}
      <Footer /> 
    </div>

    
  );
}
