import HeroHeader from "../components/HeroHeader";
import TabbedGallery from "../components/TabbedGallery";

const innGalleries = [
  {
    id: "cedar-crest",
    name: "Cedar Crest Inn",
    images: [
      {
        src: "/images/cedar-gallery/cc-1.png",
        alt: "Cedar Crest bback patio with plenty of seats for guest to relax",
      },
      {
        src: "/images/cedar-gallery/cc-2.png",
        alt: "Freshly made quiche with a side of potato cubes and a glass of orange juice",
      },
      {
        src: "/images/cedar-gallery/cc-3.png",
        alt: "Exterior view of the Biltmore Castle and its huge lawn during mid day ",
      },
      {
        src: "/images/cedar-gallery/cc-4.png",
        alt: "The Cedar Crest Inn during winter covered in snow and ready for a cozy stay.",
      },
      {
        src: "/images/cedar-gallery/cc-5.png",
        alt: "Wide Angle view of the Cedar Crest Inn during dusk in summer with its double patio and lush foliage.",
      },
      {
        src: "/images/cedar-gallery/cc-6.png",
        alt: "The guest suite building at the Cedar Crest Inn",
      },
      {
        src: "/images/cedar-gallery/cc-7.png",
        alt: "A table set with a fresh cup of coffee, bowl of greek yogurt and berries, and a cheese quiche.",
      },
      {
        src: "/images/cedar-gallery/cc-8.png",
        alt: "Inside view of the guest suite living room with a full kitchen, couch, bedroom and hightop chairs for the bar.",
      },
      {
        src: "/images/cedar-gallery/cc-9.png",
        alt: "A view from the king size bed in the guestroom with a firplace, walk-in closet, and mounted mirror.",
      },
      {
        src: "/images/cedar-gallery/cc-10.png",
        alt: "The guest parlor at the cedar crest inn with original stone fireplace and furinshings.",
      },
      {
        src: "/images/cedar-gallery/cc-11.png",
        alt: "A view of the lobby of the cedar crest in and its orginal wooden starice case and wall panels.",
      },
      {
        src: "/images/cedar-gallery/cc-12.png",
        alt: "A close up of a pink rose bush with a wooden bench for enjoying the garden full of floral plants.",
      },
      {
        src: "/images/cedar-gallery/cc-13.png",
        alt: "Inside of the main event space of the Cedar Crest Inn with a fireplace, plenty of guest seating and a walkout patio.",
      },
      {
        src: "/images/cedar-gallery/cc-14.png",
        alt: "Outside the Cedar Crest Inn looking at the front entrance and it multi leveled building with three different patios.",
      },
      {
        src: "/images/cedar-gallery/cc-15.png",
        alt: "In the garden, a staute of two kids sit and read a book surround but pink rose bushes and a clock mounted on a pole.",
      },
      {
        src: "/images/cedar-gallery/cc-16.png",
        alt: "Wide angle view of the first floor on the Cedar Crest Inn with its two louge areas for guest, stain glass windows adorn the walls.",
      },
      {
        src: "/images/cedar-gallery/cc-17.png",
        alt: "Close-up of a plate of freshly made belgium waffles topped with blueberries and powdered surgar with a side of bacon and fruit cup.",
      },
      {
        src: "/images/cedar-gallery/cc-18.png",
        alt: "Mid day view of the historic stair case with the sunlight shinning through one of the many stainglass windows.",
      },
      {
        src: "/images/cedar-gallery/cc-19.png",
        alt: "The second guest lounge area on the first floor with oringal oil painting of the lady of the house and fireplaces to cozy up to. ",
      },
      {
        src: "/images/cedar-gallery/cc-20.png",
        alt: "In the master guestroom with a king size bed, view of asheville, a wardrob and plenty of guest seating. ",
      },
      {
        src: "/images/cedar-gallery/cc-21.png",
        alt: "A view from the middle of the staircase looking at both the first and second floor. A fireplace is lit on the first floor. Mutiple guests rooms can be seen on the second. ",
      },
      {
        src: "/images/cedar-gallery/cc-22.png",
        alt: "Exterior View of The Cedar Crest Inn Bed and breakfast with the original sign and garden in midday. ",
      },
    ],
  },
  {
    id: "beaufort-house",
    name: "Beaufort House Inn",
    images: [
      {
        src: "/images/beaufort-gallery/bf-1.png",
        alt: "A view of the tall Looking Glass Waterfall and its fast flowing waters over the rocky wall. ",
      },
      {
        src: "/images/beaufort-gallery/bf-2.jpg",
        alt: "A view from a top the blue ridge parkway Craggy Gardens over seeing the lush forests of Ashville North Carolina",
      },
      {
        src: "/images/beaufort-gallery/bf-3.png",
        alt: "Beaufort House front porch with plenty of guest seating and hanging potted plants.",
      },
      {
        src: "/images/beaufort-gallery/bf-4.png",
        alt: "Exterior of the Beaufort House Inn one story guest house with walk out patios and out door seating",
      },
      {
        src: "/images/beaufort-gallery/bf-5.png",
        alt: "The Beaufort House lawn with the main two stored guest house overlooking the lawn.",
      },
      {
        src: "/images/beaufort-gallery/bf-6.png",
        alt: "A view of insdie the gozebo on the lawn with haning potted plants and a set of rocking chairs. ",
      },
      {
        src: "/images/beaufort-gallery/bf-7.png",
        alt: "A skyline view of the town of Ashville in autumn with vibrant reds, yellows, and orange on the trees mixed around the city buildings.",
      },
      {
        src: "/images/beaufort-gallery/bf-8.png",
        alt: "A view of the blue ridge mountains at sunset from a top one of the summits. ",
      },
      {
        src: "/images/beaufort-gallery/bf-9.png",
        alt: "Downtown Ashville streets busy with people and full resutraunts.",
      },
      {
        src: "/images/beaufort-gallery/bf-10.png",
        alt: "Exterior view of the two story Beaufort House Inn Bed and Breakfast with its salmon pink paint and white trimmings. ",
      },
      {
        src: "/images/beaufort-gallery/bf-11.png",
        alt: "A close up of Lake Lure in autom with its still waters and a deep forest of tress colored with red, orange, and yellow leaves.",
      },
      {
        src: "/images/beaufort-gallery/bf-12.png",
        alt: "On the private lawn of the beaufort house is a shaded hammock tied betwenn two tress. ",
      },
      {
        src: "/images/beaufort-gallery/bf-13.png",
        alt: "Looking up at the wooden historic staircase with stainglass windows letting in subtle moring light apon a wooden staute of Venus.",
      },
      {
        src: "/images/beaufort-gallery/bf-14.jpg",
        alt: "A close-up of yellow flowers growing tall with a priavte sitting area for guests to view the garden.",
      },
      {
        src: "/images/beaufort-gallery/bf-15.png",
        alt: "Inside the first floor of the Beaufort House Inn's event room with brick firplace and mutiple tables for guests to dine at.",
      },
      {
        src: "/images/beaufort-gallery/bf-16.png",
        alt: "A drone shot of the town hall in Ashville, North Carolina with a hige public park and lush green trees on a sunny day.",
      },
      {
        src: "/images/beaufort-gallery/bf-17.png",
        alt: "Inside the guest office with seating area and plenty of books for guests to read close the brick fireplace. ",
      },
      {
        src: "/images/beaufort-gallery/bf-18.png",
        alt: "A close up of white little flowers with plent of handmade bird house in the background. ",
      },
      {
        src: "/images/beaufort-gallery/bf-19.png",
        alt: "The Biltmore Castle halls with festive decoration and a two tall pine tress surround the dinning table.",
      },
      {
        src: "/images/beaufort-gallery/bf-20.png",
        alt: "Exterior of the Biltmore Castle house with on a sunny day with its four floors and huge green lawn.",
      },
      {
        src: "/images/beaufort-gallery/bf-21.png",
        alt: "Beaufort House Inn bed and breakfast with holiday string lights and a blankent of fresh snow.",
      },
      {
        src: "/images/beaufort-gallery/bf-22.png",
        alt: "The private garden for guest of the Beaufort House Inn with a quiet sitting area surring by flourishing flower bushes.",
      },
      {
        src: "/images/beaufort-gallery/bf-23.png",
        alt: "Inside the master guestroom with kingsize bed and wooden fireplace.",
      },
      {
        src: "/images/beaufort-gallery/bf-24.png",
        alt: "A painter busy with his work at the RIver Arts District in Ahseville, North Carolina",
      },
      {
        src: "/images/beaufort-gallery/bf-26.png",
        alt: "From the perspective of the stage, a live band playing to an auduice at the Asheville Music Festival",
      },
      {
        src: "/images/beaufort-gallery/bf-27.png",
        alt: "The Beaufort House Bed and Breakfast guestroom with a queen size bed and walk-out patio",
      },
      {
        src: "/images/beaufort-gallery/bf-28.png",
        alt: "The interior of the Beaufort House parlor room with multiple bookcases and a hundred eighty degree view of the garden.",
      },
    ],
  },
  {
    id: "albemarle",
    name: "Albemarle Inn",
    images: [
      {
        src: "/images/albemarle-Gallery/al-1.png",
        alt: "Inerior view of one of the guestrooms at the albemarle inn bed and breakfast with a tray of tea and crossaits on one of the double beds.",
      },
      {
        src: "/images/albemarle-Gallery/al-2.png",
        alt: "In the Albemarle Event space with it set for tea time and an orignal chandalier on the ceiling and a lit fireplace. ",
      },
      {
        src: "/images/albemarle-Gallery/al-3.png",
        alt: "Interior of the tea room with golden floral curtians and white furnishing ",
      },
      {
        src: "/images/albemarle-Gallery/al-4.png",
        alt: "Tall pine trees scatters the blue sky around Ashvillie, North Carolina",
      },
      {
        src: "/images/albemarle-Gallery/al-5.png",
        alt: "Lush, green lawn of the Albemarle Inn leading up to the back tearace with tall pine trees and floarl bushes.",
      },
      {
        src: "/images/albemarle-Gallery/al-6.png",
        alt: "A close up of some of the floral bushes around the Albemarle Property ranging in colors from white, pink, purple, and red. ",
      },
      {
        src: "/images/albemarle-Gallery/al-7.png",
        alt: "A wide angle view of the exterior of the back of the Albemarle Inn with a back tearrce and a upper balocny overlooking the lush green lawn. ",
      },
      {
        src: "/images/albemarle-Gallery/al-8.png",
        alt: "Metal reindeer scuplers holding candles in their antlers. ",
      },
      {
        src: "/images/albemarle-Gallery/al-9.png",
        alt: "The Three owners of Asheville Historic Properites accepting a diamond award for hosptiality. ",
      },
      {
        src: "/images/albemarle-Gallery/al-10.png",
        alt: "Albemarle Inn exterior covered in a freash blanket of snow with more snowfall coming down to bury the historic inn.",
      },
      {
        src: "/images/albemarle-Gallery/al-11.png",
        alt: "The Albemarle Parlor decorated in festive holiday spirt with a christmas tree next to the fireplace and a fresh plate of cookies.",
      },
      {
        src: "/images/albemarle-Gallery/al-12.png",
        alt: "A close up of the front lobby doors of the Albemarle Inn with its tall while columns and lights turned on inside. ",
      },
      {
        src: "/images/albemarle-Gallery/al-13.png",
        alt: "The front lobby with a chritmas tree and other holiday decor with the two diamond awards hung on the wall. ",
      },
      {
        src: "/images/albemarle-Gallery/al-14.png",
        alt: "A foucsed shot of the upper balcony over looking the back entrance to the propety of this historic bed and breakfast.",
      },
      {
        src: "/images/albemarle-Gallery/al-15.png",
        alt: "THe walkign gravel path leading up to the inn in spring time with a lavash cherry blossom tree in bloom and full green bushes.",
      },
      {
        src: "/images/albemarle-Gallery/al-16.png",
        alt: "A view from the back patio into the priavte garden with potted floral plants and small dining area in the garden.",
      },
      {
        src: "/images/albemarle-Gallery/al-17.png",
        alt: "Another view of the lawn of the Albemarle inn with tall pine trees to create a priavte experince for guets.",
      },
      {
        src: "/images/albemarle-Gallery/al-19.png",
        alt: "A view of the event parlour in holiday decor with table set for the next hosting event and a tall christmas tree.",
      },
      {
        src: "/images/albemarle-Gallery/al-22.png",
        alt: "The back garden of the Albemarle Inn cover in the fresh snowfall creating a cozy vibe for guest to warm up next the fireplace. ",
      },
    ],
  },
];

export default function page() {
  return (
    <main>
      <header>
        <HeroHeader
          backgroundImage="/images/Exterior/Parallax-one.png"
          title="gallery"
        />
      </header>
      <section>
        <TabbedGallery inns={innGalleries} />
      </section>
    </main>
  );
}
