export type Category = { slug: string; name: string; blurb: string; items: string[] };
export const categories: Category[] = [
  { slug: "birthday", name: "Birthday", blurb: "Warm wishes for everyone you love.",
    items: ["Mother","Father","Husband","Wife","Daughter","Son","Friends","Kids","Milestone","Funny","Elegant","Photo Birthday"] },
  { slug: "anniversary", name: "Anniversary", blurb: "Celebrate years of togetherness.",
    items: ["Wedding Anniversary","First Anniversary","Parents Anniversary","Romantic","Silver Jubilee","Golden Jubilee"] },
  { slug: "festivals", name: "Festivals", blurb: "Indian and international festivals.",
    items: ["New Year","Christmas","Diwali","Sankranti","Ugadi","Holi","Dussehra","Navratri","Ganesh Chaturthi","Sri Rama Navami","Krishna Janmashtami","Raksha Bandhan","Eid","Easter","Thanksgiving","Valentine's Day","Mother's Day","Father's Day"] },
  { slug: "occasions", name: "Occasions", blurb: "For every other good moment.",
    items: ["Congratulations","Thank You","Get Well Soon","Friendship Day","Graduation","Wedding","Engagement","Baby Shower","Newborn Baby","Good Morning","Good Night","Retirement"] },
];
export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
