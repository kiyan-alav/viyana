import MainLayout from "@/components/layouts/MainLayout";
import AboutUsAccordion from "@/components/templates/AboutUsAccordion";

function AboutUs() {
  return (
    <MainLayout>
      <h3 className="text-2xl md:text-3xl font-bold text-palette-50 pb-7 md:pb-10 lg:pb-6 -mt-1">
        ویانا؟
      </h3>
      <AboutUsAccordion />
    </MainLayout>
  );
}

export default AboutUs;
