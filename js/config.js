/**
 * Birthday Website Configuration
 * Edit this file to customize the website
 */

const BIRTHDAY_CONFIG = {
  name: "Rakshin",
  nickname: "Star",
  birthdayDate: "2026-01-01",
  age: 25,
  heroTitle: "Happy Birthday",
  heroSubtitle: "To the most amazing person in my life",
  letterSender: "Your Loving Friend",
  social: {
    instagram: "#",
    facebook: "#",
    twitter: "#",
    github: "#"
  },
  colors: {
    primary: "#FF6B9D",
    secondary: "#FFD6E8",
    accent: "#FFF4B8",
    background: "#FFF9FB",
    text: "#333333"
  },
  gallery: {
    imagesPerRow: {
      mobile: 2,
      tablet: 3,
      desktop: 4
    }
  }
};

// Make config globally available
window.BIRTHDAY_CONFIG = BIRTHDAY_CONFIG;
