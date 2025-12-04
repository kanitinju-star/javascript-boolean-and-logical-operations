// Exercise #2: Promotion Conditions

// Start coding here
let lastMonthPaidMoreThan4000; //>4000=true
let isWeekday; //mon-fri=true
let hasBoughtProductFromITCategory; //buyIT=ture
let hasAttendedDiscountEvent; //indiscount=true
let isPlatinum; //memberPlatinum=true

let hasPromotion; //true

lastMonthPaidMoreThan4000 = Number(4001);
isWeekday = "Fri";
hasBoughtProductFromITCategory = false;
hasAttendedDiscountEvent = false;
isPlatinum = false;
hasPromotion =
  ((lastMonthPaidMoreThan4000 > 4000) &&
    (isWeekday == "Mon" || isWeekday == "Tues" || isWeekday =="Wed" || isWeekday =="Thurs" || isWeekday =="Fri") &&
    (!hasBoughtProductFromITCategory) &&
    (!hasAttendedDiscountEvent)) ||
    isPlatinum;

 console.log(hasPromotion);
