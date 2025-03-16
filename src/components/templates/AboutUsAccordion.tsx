"use client";
import { Accordion, AccordionItem } from "@heroui/accordion";

export default function AboutUsAccordion() {
  return (
    <Accordion
      selectionMode="multiple"
      itemClasses={{
        title: "font-medium text-base md:text-xl",
        content: "font-normal text-sm md:text-base",
      }}
    >
      <AccordionItem key="1" title="لورم ایپسوم متن؟">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است
      </AccordionItem>
      <AccordionItem key="2" title="لورم ایپسوم متن؟">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است
      </AccordionItem>
      <AccordionItem key="3" title="لورم ایپسوم متن؟">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است
      </AccordionItem>
      <AccordionItem key="4" title="لورم ایپسوم متن؟">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است
      </AccordionItem>
      <AccordionItem key="5" title="لورم ایپسوم متن؟">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است
      </AccordionItem>
      <AccordionItem key="6" title="لورم ایپسوم متن؟">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است
      </AccordionItem>
    </Accordion>
  );
}
