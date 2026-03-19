// wordbank package - exports all copywriting data
const lifeData = require('./data/life');
const loveData = require('./data/love');
const friendshipData = require('./data/friendship');
const familyData = require('./data/family');
const travelData = require('./data/travel');
const foodData = require('./data/food');
const workData = require('./data/work');
const lifeStyleData = require('./data/life-style');
const springFestivalData = require('./data/spring-festival');
const birthdayData = require('./data/birthday');
const nationalDayData = require('./data/national-day');
const teacherDayData = require('./data/teacher-day');
const newYearData = require('./data/new-year');
const laborDayData = require('./data/labor-day');
const childrenDayData = require('./data/children-day');
const midAutumnData = require('./data/mid-autumn');

// Export all data
exports.lifeData = lifeData;
exports.loveData = loveData;
exports.friendshipData = friendshipData;
exports.familyData = familyData;
exports.travelData = travelData;
exports.foodData = foodData;
exports.workData = workData;
exports.lifeStyleData = lifeStyleData;
exports.springFestivalData = springFestivalData;
exports.birthdayData = birthdayData;
exports.nationalDayData = nationalDayData;
exports.teacherDayData = teacherDayData;
exports.newYearData = newYearData;
exports.laborDayData = laborDayData;
exports.childrenDayData = childrenDayData;
exports.midAutumnData = midAutumnData;

// Also export as an array for easy access
exports.allCategories = [
  lifeData,
  loveData,
  friendshipData,
  familyData,
  travelData,
  foodData,
  workData,
  lifeStyleData,
  springFestivalData,
  birthdayData,
  nationalDayData,
  teacherDayData,
  newYearData,
  laborDayData,
  childrenDayData,
  midAutumnData
];
