/* Shared Bengali / English language layer for Shivam Network.
   Translates interface copy only; product names, descriptions and customer-entered data remain unchanged unless an exact UI phrase matches. */
(function(){
"use strict";
const pairs = {
"শিবম নেটওয়ার্ক":"Shivam Network","আপনার আপনজনের দোকান":"Your trusted neighborhood shop","দোকান পরিচালনা":"Shop Management","মেইন ওয়েবসাইট":"Main Website","অ্যাপ ইনস্টল":"Install App",
"অ্যাডমিন লগইন":"Admin Login","অনুমোদিত Firebase Admin অ্যাকাউন্ট দিয়ে প্রবেশ করুন।":"Sign in with an authorized Firebase Admin account.","ইমেল":"Email","পাসওয়ার্ড":"Password","লগইন করুন":"Log In","লগইট করুন":"Log Out","লগআউট":"Log Out",
"অ্যাডমিন মেনু":"Admin Menu","হোম / ড্যাশবোর্ড":"Home / Dashboard","ড্যাশবোর্ড":"Dashboard","নতুন পণ্য যোগ":"Add Product","নতুন পণ্য যোগ করুন":"Add New Product","পণ্যের তালিকা":"Product Inventory","ক্যাটাগরি":"Categories","অর্ডার ম্যানেজমেন্ট":"Order Management","অর্ডার SMS নোটিফিকেশন":"Order SMS Notifications","কাস্টমার":"Customers","কাস্টমার তালিকা":"Customer List","স্টক রিপোর্ট":"Stock Report","সার্ভিস অনুরোধ":"Service Requests","কাস্টমার রিভিউ":"Customer Reviews","Wallet টপ-আপ":"Wallet Top-up","Wallet টপ-আপ অনুমোদন":"Wallet Top-up Approval",
"সব রিফ্রেশ":"Refresh All","রিফ্রেশ":"Refresh","দোকানের সারাংশ":"Shop Summary","সক্রিয় পণ্য":"Active Products","মোট অর্ডার":"Total Orders","নতুন অর্ডার":"New Orders","কম স্টক":"Low Stock","ডেলিভারি সম্পন্ন অর্ডারের মোট মূল্য: ":"Total value of delivered orders: ","— এটি পেমেন্ট-যাচাইকৃত আয় নয়।":"— This is not verified payment income.","দ্রুত কাজ":"Quick Actions","অর্ডার দেখুন":"View Orders","স্টক দেখুন":"View Stock",
"যত বেশি সঠিক তথ্য দেবেন, কাস্টমার তত ভালোভাবে পণ্যটি যাচাই করে বুঝতে পারবেন।":"The more accurate details you provide, the easier it is for customers to understand the product.","পণ্যের নাম *":"Product Name *","ক্যাটাগরি *":"Category *","ব্র্যান্ড":"Brand","মডেল":"Model","SKU":"SKU","দাম":"Price","MRP":"MRP","স্টক":"Stock","রং":"Color","ওয়ারেন্টি":"Warranty","বিবরণ":"Description","ছবি":"Image","ছবি নির্বাচন করুন":"Choose Image","পণ্য সেভ করুন":"Save Product","সব পরিবর্তন সেভ করুন":"Save All Changes","বিস্তারিত এডিট":"Edit Details","পণ্য বন্ধ করুন":"Deactivate","আবার চালু করুন":"Reactivate","তালিকা থেকে সরান":"Remove from List","সক্রিয়: ":"Active: ","বন্ধ: ":"Inactive: ","এই ফিল্টারে কোনো পণ্য নেই।":"No products match this filter.","সব পণ্য":"All Products","সক্রিয় পণ্য":"Active Products","বন্ধ পণ্য":"Inactive Products",
"পণ্যের তথ্য ও স্টক আপডেট হয়েছে।":"Product details and stock updated.","পণ্যের অবস্থা পরিবর্তন হয়েছে।":"Product status updated.","পণ্যটি Inventory তালিকা থেকে সরানো হয়েছে। পুরোনো অর্ডারের তথ্য অক্ষত আছে।":"Product removed from the inventory list. Previous order records are preserved.","শুধু বন্ধ পণ্য তালিকা থেকে সরানো যাবে।":"Only inactive products can be removed from the list.","পণ্যের বিস্তারিত এডিট করুন":"Edit Product Details","পণ্য সেভ হচ্ছে…":"Saving product…","পণ্য লোড হচ্ছে…":"Loading products…",
"নাম":"Name","মোবাইল":"Mobile","ঠিকানা":"Address","অর্ডার সংখ্যা":"Order Count","পণ্য":"Product","পরিমাণ":"Amount","পেমেন্ট":"Payment","পেমেন্ট অবস্থা":"Payment Status","অর্ডারের অবস্থা":"Order Status","নতুন":"New","নিশ্চিত":"Confirmed","পাঠানো হয়েছে":"Shipped","ডেলিভারি সম্পন্ন":"Delivered","বাতিল":"Cancelled","পরিশোধিত":"Paid","বাকি":"Unpaid","পেমেন্ট বাকি":"Payment Unpaid","পেমেন্ট পেয়েছি":"Payment Received","Cash on Delivery":"Cash on Delivery","ডেলিভারিতে UPI QR":"UPI QR at Delivery","ডেলিভারির সময় UPI QR":"UPI QR at Delivery",
"অনুমোদনের অপেক্ষায়":"Awaiting Approval","প্রকাশিত":"Published","প্রত্যাখ্যাত":"Rejected","অনুমোদন":"Approve","অনুমোদন করুন":"Approve","প্রত্যাখ্যান":"Reject","ওয়েবসাইট থেকে সরান":"Remove from Website","রিভিউ রিফ্রেশ":"Refresh Reviews","এখনও কোনো কাস্টমার রিভিউ আসেনি।":"No customer reviews yet.","এখনও কোনো কাস্টমার অর্ডার করেননি।":"No customer orders yet.","এখনও কোনো পণ্য নেই।":"No products yet.",
"যেসব পণ্যের স্টক ৫ বা তার কম, সেগুলো এখানে দেখানো হবে।":"Products with stock of 5 or less are shown here.","সব সক্রিয় পণ্যের স্টক ৫-এর বেশি।":"All active products have stock above 5.","পণ্যের ক্যাটাগরি":"Product Categories","পণ্য":"Products",
"মোবাইল / কম্পিউটার সার্ভিস অনুরোধ":"Mobile / Computer Service Requests","গ্রাহকদের অনলাইন সার্ভিস অনুরোধ এবং কাজের অবস্থা এখানে পরিচালনা করুন।":"Manage customers’ online service requests and job status here.","কাজের অবস্থা":"Job Status","যোগাযোগ হয়েছে":"Contacted","কাজ চলছে":"In Progress","প্রস্তুত":"Ready","সম্পন্ন":"Completed","WhatsApp":"WhatsApp","এখনও কোনো সার্ভিস অনুরোধ আসেনি।":"No service requests yet.",
"SMS সেটিং সেভ করুন":"Save SMS Settings","SMS সেটিং সেভ হচ্ছে…":"Saving SMS settings…","টেস্ট SMS পাঠান":"Send Test SMS","টেস্ট SMS পাঠানো হচ্ছে…":"Sending test SMS…","SMS সেটিং সেভ করুন":"Save SMS Settings","SMS যাবে:":"SMS will be sent to:","SMS সেটিং এখানেই করুন":"Configure SMS Settings Here","SMS provider থেকে পাওয়া API Key এবং দোকানের SMS পাওয়ার ১০ সংখ্যার মোবাইল নম্বর লিখে সেভ করুন। API Key সেভ হওয়ার পরে নিরাপত্তার জন্য আর দেখানো হবে না। পরিবর্তন করতে নতুন Key লিখুন।":"Enter the API key from your SMS provider and the 10-digit shop mobile number, then save. The API key will be hidden after saving. Enter a new key to change it.","Fast2SMS API Key":"Fast2SMS API Key","অ্যাডমিনের মোবাইল নম্বর":"Admin Mobile Number","১০ সংখ্যার ভারতীয় মোবাইল নম্বর":"10-digit Indian mobile number","নতুন অর্ডার তৈরি হলে অর্ডার নম্বর, মোট দাম ও কাস্টমারের নাম এই নম্বরে SMS পাঠানোর চেষ্টা হবে। সেটিং শুধু Admin API দিয়ে ব্যবহৃত হবে; কাস্টমারদের দেখানো হবে না।":"When a new order is created, an SMS with the order number, total and customer name will be attempted to this number. These settings are used only by the Admin API and are not shown to customers.","SMS সরবরাহকারীর নীতি, ব্যালেন্স ও DLT/টেমপ্লেট যাচাইয়ের কারণে SMS পাঠাতে দেরি হতে পারে বা ব্যর্থ হতে পারে।":"SMS may be delayed or fail due to provider policies, balance, or DLT/template verification.",
"শুধু Google Pay Business / ব্যাংকে প্রকৃত টাকা জমা হয়েছে এবং UTR মিলেছে নিশ্চিত হওয়ার পর অনুমোদন করুন। কেবল স্ক্রিনশট বা কাস্টমারের দাবি দেখে অনুমোদন করবেন না।":"Approve only after confirming the money was actually received in Google Pay Business / bank and the UTR matches. Do not approve based only on a screenshot or customer claim.","টাকা যাচাই হয়েছে — অনুমোদন":"Payment Verified — Approve","যাচাইয়ের অপেক্ষায়":"Awaiting Verification","অনুমোদিত":"Approved","পর্যালোচনাকারী UID:":"Reviewed by UID:","জমার সময়:":"Submitted at:","কাস্টমার UID:":"Customer UID:","UTR / Reference:":"UTR / Reference:","এখনও কোনো Wallet টপ-আপ অনুরোধ নেই।":"No Wallet top-up requests yet.",
"কাস্টমারের রিভিউ এখানে আগে পরীক্ষা করুন। অনুমোদন করলে তবেই মেইন ওয়েবসাইটে প্রকাশ হবে।":"Review customer feedback here. It will appear on the main website only after approval.","Delivered order থেকে কেনাকাটা যাচাই হয়েছে":"Purchase verified from a delivered order","কেনাকাটা যাচাই করা যায়নি":"Purchase could not be verified",
"পণ্যের নাম":"Product Name","স্টক ফিল্টার":"Inventory Filter","সব":"All","আপডেট: ":"Updated: ","লোড হচ্ছে…":"Loading…","সেটিং পরীক্ষা হচ্ছে…":"Checking settings…","সেট করা হয়নি":"Not configured","অনুরোধ সফল হয়নি":"Request failed","লগইন হয়নি: ":"Login failed: ","অনুরোধ #":"Request #","অর্ডার #":"Order #","টপ-আপ #":"Top-up #","পরিষেবা:":"Service:","ডিভাইস:":"Device:","সমস্যা:":"Issue:","নাম:":"Name:","মোবাইল:":"Mobile:","কাস্টমার:":"Customer:","পণ্য:":"Products:","মোট:":"Total:","ঠিকানা:":"Address:","রেটিং:":"Rating:",
"শুধু বন্ধ পণ্য":"Inactive products only","পণ্যের তালিকা থেকে সরাবেন? পুরোনো অর্ডারের তথ্য অক্ষত থাকবে।":"Remove this product from the inventory list? Previous order records will remain intact.",
"মোবাইল, চার্জার, হেডফোন খুঁজুন…":"Search mobiles, chargers, headphones…","পণ্য খুঁজুন":"Search products","অ্যাকাউন্ট":"Account","কার্ট":"Cart","যোগাযোগ":"Contact","শপিং":"Shop","রিচার্জ ও বিল পে":"Recharge & Bill Pay","মোবাইল অ্যাকসেসরিজ":"Mobile Accessories","হেডফোন ও অডিও":"Headphones & Audio","চার্জার ও কেবল":"Chargers & Cables","সার্ভিসিং":"Services","দোকানের ঠিকানা":"Shop Address","প্রধান মেনু":"Main Menu","হোম":"Home","মোবাইল ফোন":"Mobile Phones","সব পণ্য":"All Products","মোবাইল রিপেয়ারিং":"Mobile Repair","রিচার্জ বিভাগ খুলুন":"Open Recharge Section","রিচার্জ ও বিল পে":"Recharge & Bill Pay","সব মোবাইল অ্যাকসেসরিজ":"All Mobile Accessories","পণ্য দেখুন, সার্চ করুন এবং কার্টে যোগ করুন":"Browse products, search and add to cart","চার্জার":"Chargers","ডেটা কেবল":"Data Cables","হেডফোন ও ইয়ারফোন":"Headphones & Earphones","TWS ইয়ারবাডস":"TWS Earbuds","ব্লুটুথ স্পিকার":"Bluetooth Speakers","মোবাইল কভার":"Mobile Covers","টেম্পার্ড গ্লাস":"Tempered Glass","পাওয়ার ব্যাংক":"Power Banks","আমার অ্যাকাউন্ট":"My Account","মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করুন। প্রথমবার OTP যাচাই করে পাসওয়ার্ড তৈরি করুন। নাম ও ঠিকানা একবার সেভ করলেই পরের অর্ডারে আবার লিখতে হবে না।":"Log in with your mobile number and password. Verify by OTP the first time to create a password. Save your name and address once to avoid entering them again for future orders.","১০ সংখ্যার মোবাইল নম্বর":"10-digit mobile number","আপনার পাসওয়ার্ড":"Your password","মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন":"Log in with mobile number and password","প্রথমবার অ্যাকাউন্ট তৈরি বা পাসওয়ার্ড নতুন করে সেট করতে একবার OTP যাচাই করুন।":"Verify once with OTP to create an account or reset your password.","প্রথমবার / পাসওয়ার্ড সেট করতে OTP পাঠান":"Send OTP for first-time setup / password reset","SMS-এ পাওয়া OTP":"OTP received by SMS","৬ সংখ্যার OTP":"6-digit OTP","OTP যাচাই করুন":"Verify OTP","নতুন পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)":"New password (at least 8 characters)","নতুন পাসওয়ার্ড":"New password","পাসওয়ার্ড সেভ করুন":"Save Password","মোবাইল নম্বর যাচাই হয়েছে":"Mobile number verified","আপনার নাম":"Your Name","পুরো নাম":"Full Name","বাড়ি/রাস্তা/এলাকার ঠিকানা":"House / Street / Area Address","বাড়ি, রাস্তা, এলাকা":"House, street, area","পিন কোড (পশ্চিমবঙ্গ)":"PIN Code (West Bengal)","৬ সংখ্যার PIN":"6-digit PIN","ঠিকানা সেভ করুন":"Save Address","লগআউট":"Log Out","আপনার অর্ডার":"Your Orders","কার্ট থেকে অর্ডারের অনুরোধ পাঠান":"Submit an order request from your cart","শপিং কার্ট":"Shopping Cart","এখনও কোনো পণ্য যোগ করা হয়নি।":"No products have been added yet.","মোট:":"Total:","অর্ডার কনফার্ম করুন":"Confirm Order","ডেলিভারির ঠিকানা":"Delivery Address","পেমেন্ট পদ্ধতি":"Payment Method","অর্ডার জমা দিন":"Place Order","মোবাইল রিপেয়ারিং সার্ভিস":"Mobile Repair Service","কম্পিউটার সার্ভিসিং":"Computer Servicing","সার্ভিস বুক করুন":"Book a Service","আমাদের পরিষেবা":"Our Services","যোগাযোগ:":"Contact:","ঠিকানা:":"Address:","এখনই যোগাযোগ করুন":"Contact Now","আপনার প্রয়োজনীয় প্রযুক্তি সহায়তা":"Technology support when you need it","মোবাইল, অ্যাকসেসরিজ ও রিপেয়ারিং—সব এক ঠিকানায়":"Mobiles, accessories and repairs — all in one place","পণ্য দেখুন":"View Products","দোকানে যোগাযোগ করুন":"Contact the Shop","অফার জানুন":"View Offers","শিবম নেটওয়ার্কের বিশেষ অফার":"Special Offers from Shivam Network","অ্যাপ ইনস্টল":"Install App","মেনু বন্ধ করুন":"Close Menu","পণ্যের বিস্তারিত":"Product Details","বন্ধ করুন":"Close","সক্রিয়":"Active","বন্ধ":"Inactive","স্টক নেই":"Out of Stock","কার্টে যোগ করুন":"Add to Cart","পণ্য লোড হচ্ছে…":"Loading products…","এই বিভাগে পণ্য নেই।":"No products in this category.","পণ্য এখন লোড হচ্ছে না। একটু পরে আবার চেষ্টা করুন।":"Products are unavailable right now. Please try again later.",
"একটি ছবি নির্বাচন করুন":"Please select an image","ছবি পড়া যায়নি":"Could not read the image","ছবিটি খোলা যায়নি":"Could not open the image","ছবিটি ছোট করা যাচ্ছে না। অন্য ছবি দিন।":"Could not resize the image. Please choose another image.","ছবি তৈরি করা যায়নি":"Could not create the image","ছবি প্রস্তুত হচ্ছে…":"Preparing image…","ছবি প্রস্তুত। এখন পণ্য সেভ করতে পারবেন।":"Image is ready. You can now save the product.","ছবি সরানো হয়েছে।":"Image removed.","পণ্যের সব তথ্য আপডেট হয়েছে।":"All product details have been updated.","নতুন পণ্য ও সব বিবরণ সেভ হয়েছে।":"New product and all details saved.","provider-এ পাঠানো":"Sent to provider","ব্যর্থ":"Failed","অপেক্ষায়":"Pending","পুরোনো অর্ডার":"Older order","অন্যান্য":"Other","এখনও কোনো ক্যাটাগরিতে পণ্য নেই।":"No products in any category yet.","✓ Delivered order থেকে কেনাকাটা যাচাই হয়েছে":"✓ Purchase verified from a delivered order","সেট করা নেই":"Not configured","আগে SMS সেটিং সেভ করুন":"Save SMS settings first","অ্যাডমিনের মোবাইল নম্বর লিখুন।":"Enter the admin mobile number.","প্রথমবার সেভ করতে SMS API Key লিখুন।":"Enter the SMS API key for the first save.","অনুগ্রহ করে নির্ধারিত ফোনে SMS এসেছে কি না দেখুন।":"Please check whether the SMS arrived on the configured phone.","Google Pay Business / ব্যাংকে এই UTR-এর টাকা সত্যিই জমা হয়েছে নিশ্চিত করেছেন?":"Have you confirmed that this UTR amount was actually received in Google Pay Business / bank?","যাচাইয়ের পর Wallet ব্যালেন্সে টাকা যোগ হয়েছে।":"After verification, the amount was added to the Wallet balance.","অনুরোধ প্রত্যাখ্যান হয়েছে।":"The request was rejected.","রেটিং:":"Rating:","ক্যাটাগরি:":"Category:","স্টক:":"Stock:","অনুমোদন":"Approve","প্রত্যাখ্যান":"Reject","কাস্টমার UID:":"Customer UID:","পরিমাণ:":"Amount:","জমার সময়:":"Submitted at:","পর্যালোচনাকারী UID:":"Reviewed by UID:","পণ্যের নাম খুঁজুন…":"Search product names…","আপডেট: ":"Updated: ","টেস্ট SMS পাঠানো হচ্ছে…":"Sending test SMS…","SMS সেটিং সেভ হচ্ছে…":"Saving SMS settings…","নতুন পণ্য ও সব বিবরণ সেভ হয়েছে।":"New product and all details saved.","এই পণ্যটি Inventory তালিকা থেকে সরাবেন? পুরোনো অর্ডারের তথ্য অক্ষত থাকবে।":"Remove this product from the inventory list? Previous order details will remain intact.","SMS: ":"SMS: ","টাকা জমা":"Money added","লেনদেন":"Transaction","এখনও কোনো Wallet লেনদেন নেই।":"No Wallet transactions yet.","Wallet দেখতে আগে OTP লগইন করুন":"Log in with OTP to view Wallet","লগইন করলে লেনদেন দেখা যাবে।":"Transactions will appear after login.","সক্রিয় পণ্য":"Active Products","বন্ধ পণ্য":"Inactive Products","সক্রিয়: ":"Active: "," · বন্ধ: ":" · Inactive: ",
"শিবম নেটওয়ার্ক — মোবাইল ফোন, মোবাইল অ্যাকসেসরিজ ও মোবাইল রিপেয়ারিং, ফুলবাড়িয়া গড়বেতা।":"Shivam Network — mobile phones, mobile accessories and mobile repair, Phulbaria, Garbeta.",
"পণ্যের পৃষ্ঠা":"Product Page","মোবাইল অ্যাকসেসরিজ ক্যাটাগরি":"Mobile Accessories Category","শিবম নেটওয়ার্ক UPI QR কোড":"Shivam Network UPI QR Code","১০ সংখ্যার নম্বর":"10-digit number","যেমন: Samsung Galaxy / Redmi Note":"Example: Samsung Galaxy / Redmi Note","কী সমস্যা হচ্ছে সংক্ষেপে লিখুন":"Briefly describe the issue",
"রিচার্জ ও বিল পেমেন্ট":"Recharge & Bill Payment","যেমন 100":"Example: 100","পেমেন্টের রসিদে থাকা Reference নম্বর":"Reference number on the payment receipt","মোবাইল রিচার্জ":"Mobile Recharge","DTH রিচার্জ":"DTH Recharge","বিদ্যুৎ বিল":"Electricity Bill","পানির বিল":"Water Bill","গ্যাস বিল":"Gas Bill","ব্রডব্যান্ড / ল্যান্ডলাইন":"Broadband / Landline","নম্বর লিখুন":"Enter number","যেমন 199":"Example: 199","মোবাইল • অ্যাকসেসরিজ • কম্পিউটার সার্ভিস":"Mobile • Accessories • Computer Services","WhatsApp যোগাযোগ":"Contact on WhatsApp","☰ প্রধান মেনু":"☰ Main Menu","অর্ডার / কার্ট":"Orders / Cart","অ্যাডমিন প্যানেল":"Admin Panel","আপনার প্রযুক্তির নির্ভরযোগ্য ঠিকানা":"Your trusted technology destination","মোবাইল অ্যাকসেসরিজ, মোবাইল রিপেয়ারিং এবং কম্পিউটার সার্ভিসের জন্য চলে আসুন শিবম নেটওয়ার্কে। পণ্য বেছে নিয়ে WhatsApp-এ অর্ডারের অনুরোধ পাঠান।":"Visit Shivam Network for mobile accessories, mobile repairs and computer services. Choose products and send an order request on WhatsApp.",
"দৈনন্দিন দরকারি পণ্য":"Everyday Essentials","রিপেয়ারিং":"Repairs","মোবাইল ও কম্পিউটার সার্ভিস":"Mobile & Computer Services","সহজ অর্ডার":"Easy Ordering","WhatsApp-এ যোগাযোগ":"Contact on WhatsApp","সব পণ্য / ক্যাটাগরি অনুযায়ী":"All Products / By Category","ক্যাটাগরি বেছে পণ্য দেখুন, তারপর কার্টে যোগ করুন":"Choose a category, browse products, then add them to your cart","শপিং কার্ট (":"Shopping Cart (","পণ্যের চূড়ান্ত দাম ও স্টক দোকান থেকে নিশ্চিত করা হবে।":"Final product prices and stock will be confirmed by the shop.",
"আপনার তথ্য":"Your Details","নাম লিখুন":"Enter name","মোবাইল নম্বর":"Mobile Number","মোবাইল নম্বর লিখুন":"Enter mobile number","বাড়ির ঠিকানা":"Home Address","পিন কোড (শুধু পশ্চিমবঙ্গ)":"PIN Code (West Bengal only)","৬ সংখ্যার পশ্চিমবঙ্গ PIN":"6-digit West Bengal PIN","ডেলিভারির সময় UPI QR স্ক্যান করে পেমেন্ট":"Pay by scanning the UPI QR at delivery","UPI পেমেন্টের জন্য দোকানের Google Pay UPI ID:":"Shop Google Pay UPI ID for UPI payments:","পেমেন্ট ডেলিভারির সময় দোকানের কর্মীর সামনে করবেন।":"Make the payment in front of shop staff at the time of delivery.",
"এটি অর্ডারের অনুরোধ। দোকান থেকে দাম, স্টক, ডেলিভারি ও পেমেন্ট নিশ্চিত না হওয়া পর্যন্ত কোনো পেমেন্ট করবেন না।":"This is an order request. Do not make any payment until the shop confirms the price, stock, delivery and payment details.",
"Google Pay / UPI পেমেন্ট":"Google Pay / UPI Payment","ডেলিভারির সময় এই QR স্ক্যান করুন অথবা UPI ID ব্যবহার করুন। টাকা পাঠানোর আগে দোকানের কর্মীর সঙ্গে অর্ডার ও পরিমাণ মিলিয়ে নিন।":"Scan this QR at delivery or use the UPI ID. Confirm the order and amount with shop staff before sending money.",
"UPI অ্যাপে পেমেন্ট খুলুন":"Open Payment in UPI App","পেমেন্ট সম্পন্ন হলে দোকান থেকে যাচাই করিয়ে নিন। শুধু স্ক্রিনশট দেখে পেমেন্ট নিশ্চিত ধরা হবে না।":"After payment, ask the shop to verify it. A screenshot alone is not proof of payment.",
"ডিসপ্লে পরিবর্তন ও মোবাইল মেরামতির জন্য যোগাযোগ করুন।":"Contact us for display replacement and mobile repairs.","কম্পিউটার সার্ভিস":"Computer Services","কম্পিউটার সার্ভিসিং ও অনলাইন কাজের সহায়তা।":"Computer servicing and online assistance.",
"চার্জার, ডেটা কেবল, ইয়ারবাড, হেডফোন, কভারসহ বিভিন্ন পণ্য।":"Products including chargers, data cables, earbuds, headphones and covers.","যোগাযোগ: দেবাশিস কর্মকার":"Contact: Debasish Karmakar","ঠিকানা: ফুলবাড়িয়া, জাদবগঞ্জ, গড়বেতা, পশ্চিম মেদিনীপুর, পশ্চিমবঙ্গ – 721127":"Address: Phulbaria, Jadavganj, Garbeta, Paschim Medinipur, West Bengal – 721127","© শিবম নেটওয়ার্ক • আপনার আপনজনের দোকান":"© Shivam Network • Your trusted neighborhood shop",
"একটি কমান":"Remove one","স্টকের বেশি যোগ করা যাবে না।":"You cannot add more than the available stock.","অর্ডার পাঠানোর আগে কার্টে অন্তত একটি পণ্য যোগ করুন।":"Add at least one product to your cart before placing an order.","শুধু পশ্চিমবঙ্গের বৈধ PIN কোড (700000–743999) দিয়ে অর্ডার করা যাবে।":"Orders are accepted only with a valid West Bengal PIN code (700000–743999).","অর্ডার জমা হচ্ছে…":"Submitting order…","ডেলিভারির সময় Google Pay / UPI QR":"Google Pay / UPI QR at Delivery","অর্ডার সফলভাবে জমা হয়েছে। অর্ডার ID: ":"Order submitted successfully. Order ID: ","। Admin Panel-এ অর্ডারটি দেখা যাবে।":". The order will appear in the Admin Panel.","অর্ডার জমা হয়নি। আবার চেষ্টা করুন।":"Order could not be submitted. Please try again.","অর্ডার জমা হয়নি।":"Order could not be submitted.","পণ্য বেছে নিয়ে WhatsApp-এ অর্ডারের অনুরোধ পাঠান।":"Choose products and send an order request on WhatsApp.",
"রিভিউ দিতে আগে OTP লগইন করুন।":"Log in with OTP before submitting a review.","রিভিউ জমা হয়নি":"Review could not be submitted","এই পণ্যের পর্যাপ্ত স্টক নেই।":"There is not enough stock for this product.","প্রোফাইল লোড হয়নি।":"Profile could not be loaded.","যাচাইকৃত মোবাইল: ":"Verified mobile: ",", পশ্চিমবঙ্গ – ":", West Bengal – ","প্রথমে আমার অ্যাকাউন্টে ঠিকানা সেভ করুন।":"Save your address in My Account first.","লগইন করা হয়েছে। আপনার সেভ করা ঠিকানা ব্যবহার হবে।":"You are logged in. Your saved address will be used.","অর্ডার করতে আগে মোবাইল নম্বরে OTP দিয়ে লগইন করে ঠিকানা সেভ করুন।":"To place an order, log in with mobile OTP and save your address first.","সঠিক ১০ সংখ্যার ভারতীয় মোবাইল নম্বর লিখুন।":"Enter a valid 10-digit Indian mobile number.","আপনার পাসওয়ার্ড লিখুন।":"Enter your password.","লগইন হচ্ছে…":"Logging in…","লগইন সফল হয়েছে।":"Login successful.","মোবাইল নম্বর বা পাসওয়ার্ড ভুল। প্রথমবার হলে OTP দিয়ে পাসওয়ার্ড তৈরি করুন।":"Incorrect mobile number or password. If this is your first time, create a password using OTP.",
"OTP পাঠানো হচ্ছে…":"Sending OTP…","OTP আপনার ফোনের SMS-এ পাঠানো হয়েছে। নিরাপত্তার জন্য কোডটি ওয়েবসাইটে দেখানো হয় না।":"The OTP has been sent by SMS to your phone. For security, the code is not displayed on the website.","OTP পাঠানো যায়নি: ":"Could not send OTP: ","৬ সংখ্যার OTP লিখুন।":"Enter the 6-digit OTP.","লগইন সফল হয়েছে। এখন শপিং করতে পারবেন।":"Login successful. You can now shop.","মোবাইল নম্বর যাচাই হয়েছে। এবার পাসওয়ার্ড তৈরি করুন।":"Mobile number verified. Now create a password.","কমপক্ষে ৮ অক্ষরের পাসওয়ার্ড দিন।":"Enter a password with at least 8 characters.","আগে OTP যাচাই করুন।":"Verify OTP first.","পাসওয়ার্ড সেভ হচ্ছে…":"Saving password…","পাসওয়ার্ড সেভ হয়েছে। এখন থেকে মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করতে পারবেন।":"Password saved. You can now log in using your mobile number and password.","Firebase Console-এ Email/Password sign-in চালু করতে হবে।":"Enable Email/Password sign-in in Firebase Console.","ঠিকানা সেভ হয়নি।":"Address could not be saved.","আপনার তথ্য ও ঠিকানা সেভ হয়েছে।":"Your details and address have been saved.","আগে আমার অ্যাকাউন্টে মোবাইল নম্বরে OTP দিয়ে লগইন করে ঠিকানা সেভ করুন।":"First log in with mobile OTP in My Account and save your address.",
"জমা হচ্ছে…":"Submitting…","অনুরোধ জমা হয়নি।":"Request could not be submitted.","সফল! আপনার অনুরোধ নম্বর: ":"Success! Your request number: ","। দোকান থেকে যোগাযোগ করা হবে।":". The shop will contact you.","সার্ভিস অনুরোধ পাঠান":"Submit Service Request","আপনার মোবাইল নম্বর লিখে OTP পাঠান। OTP যাচাই হলেই অ্যাপের সম্পূর্ণ শপিং বিভাগ খুলবে।":"Enter your mobile number and request an OTP. The full shopping section of the app will open after OTP verification.",
"বিদ্যুৎ সরবরাহকারী নির্বাচন করুন":"Select Electricity Provider","পানীয় জল সরবরাহকারী নির্বাচন করুন":"Select Drinking Water Provider","রিচার্জ ও বিল পেমেন্টের সংযোগ এখনও চালু করা হয়নি। কোনো টাকা কাটা হয়নি এবং কোনো লেনদেন জমা হয়নি। অনুমোদিত পরিষেবা সংযোগের পর এই ধাপ চালু হবে।":"Recharge and bill payment integration is not active yet. No money has been deducted and no transaction has been submitted. This step will be enabled after an authorized service integration.",
"Chrome-এর উপরের ডানদিকে ⋮ চাপুন, তারপর Install app অথবা Add to Home screen নির্বাচন করুন।":"Tap ⋮ at the top-right of Chrome, then select Install app or Add to Home screen.","স্টক: ":"Stock: ",
"শিবম নেটওয়ার্কে অর্ডারের অনুরোধ\nঅর্ডার ID: ":"Order request at Shivam Network\nOrder ID: ",
"\nপেমেন্ট: ":"\nPayment: ",
"\n\nপণ্য:\n":"\n\nProducts:\n",
"\n\nনাম: ":"\n\nName: ",
"\nমোবাইল: ":"\nMobile: ",
"\nঠিকানা: ":"\nAddress: ",
"\n\nদাম ও ডেলিভারি নিশ্চিত করে জানাবেন।":"\n\nPlease confirm the price and delivery details.",
"আমার প্রোফাইল":"My Profile",
"আমার অর্ডার":"My Orders",
"আপনার অ্যাকাউন্ট থেকে করা সব অর্ডারের তালিকা ও বর্তমান অবস্থা":"All orders placed from your account and their current status",
"রিফ্রেশ":"Refresh",
"লগইন করলে আপনার অর্ডার এখানে দেখা যাবে।":"Your orders will appear here after you log in.",
"অর্ডার দেখতে লগইন করুন।":"Log in to view your orders.",
"আপনার অর্ডার লোড হচ্ছে…":"Loading your orders…",
"অর্ডার লোড করা যায়নি।":"Could not load orders.",
"আপনি এখনও কোনো অর্ডার করেননি। পণ্য বেছে অর্ডার করলে এখানে দেখা যাবে।":"You have not placed any orders yet. Your orders will appear here after you shop.",
"অপেক্ষমাণ":"Pending",
"নিশ্চিত":"Confirmed",
"পাঠানো হয়েছে":"Shipped",
"ডেলিভারি সম্পন্ন":"Delivered",
"বাতিল":"Cancelled",
"তারিখ: ":"Date: ",
"পেমেন্ট: ":"Payment: ",
"অবস্থা: ":"Payment status: ",
"পরিশোধিত":"Paid",
"অপরিশোধিত":"Unpaid",
"ডেলিভারির সময় UPI":"UPI on Delivery",
"অর্ডার #":"Order #",
"পণ্যের বিবরণ নেই":"No item details",
"মোট: ₹":"Total: ₹",
"অর্ডারের তালিকা লোড করা যায়নি।":"Could not load your order history.",
"কাস্টমার অ্যাকাউন্ট মেনু":"Customer account menu"
,"↩️ রিটার্ন / রিফান্ড":"↩️ Returns / Refunds","🛠️ সার্ভিস হিস্ট্রি":"🛠️ Service History","রিটার্ন ও রিফান্ড":"Returns & Refunds","রিটার্নের আবেদন ও রিফান্ডের অবস্থা":"Return requests and refund status","সার্ভিস হিস্ট্রি":"Service History","সম্ভাব্য ডেলিভারি:":"Estimated delivery:","দোকান থেকে এখনও সময় জানানো হয়নি":"The shop has not provided a delivery estimate yet","অর্ডার বাতিল করুন":"Cancel Order","রিটার্ন আবেদন":"Request Return","রিটার্নের কারণ লিখুন (কমপক্ষে ৫ অক্ষর):":"Enter the return reason (at least 5 characters):","রিটার্নের তথ্য লোড হচ্ছে…":"Loading return information…","রিটার্ন লোড হয়নি":"Could not load returns","আবেদন জমা হয়েছে":"Request submitted","রিটার্ন অনুমোদিত":"Return approved","রিটার্ন প্রত্যাখ্যাত":"Return rejected","পণ্য ফেরত পাওয়া গেছে":"Item received back","রিটার্ন সম্পন্ন":"Return completed","আবেদন নেই":"No return request","প্রযোজ্য নয়":"Not applicable","রিফান্ড অপেক্ষমাণ":"Refund pending","রিফান্ড প্রক্রিয়াধীন":"Refund processing","রিফান্ড সম্পন্ন":"Refund completed","রিফান্ড ব্যর্থ":"Refund failed","এখনও কোনো রিটার্ন আবেদন নেই।":"No return requests yet.","সার্ভিস হিস্ট্রি লোড হচ্ছে…":"Loading service history…","সার্ভিস হিস্ট্রি লোড হয়নি":"Could not load service history","এখনও কোনো সার্ভিস অনুরোধ নেই।":"No service requests yet.","সমস্যা:":"Issue:","জমার সময়:":"Submitted:","ডেলিভারি তথ্য সেভ করুন":"Save Delivery Details","সম্ভাব্য ডেলিভারি তারিখ/সময়":"Estimated delivery date/time","ডেলিভারি সময়ের নোট":"Delivery time note","কাস্টমারকে দেখানোর আপডেট":"Update shown to customer","অর্ডারের বর্তমান আপডেট":"Current order update","রিটার্ন ও রিফান্ড ম্যানেজমেন্ট":"Returns & Refund Management","রিটার্ন যাচাই করে অনুমোদন/প্রত্যাখ্যান করুন এবং রিফান্ডের অবস্থা আপডেট করুন।":"Review return requests, approve/reject them, and update refund status.","রিটার্ন অবস্থা":"Return status","রিফান্ড অবস্থা":"Refund status","অনুমোদিত":"Approved","প্রত্যাখ্যাত":"Rejected","পণ্য ফেরত পাওয়া গেছে":"Item received","সম্পন্ন":"Completed","অপেক্ষমাণ":"Pending","প্রক্রিয়াধীন":"Processing","ফেরত সম্পন্ন":"Refunded","ব্যর্থ":"Failed","কাস্টমারকে নোট":"Note for customer","আপডেট বা রিফান্ডের বিবরণ":"Update or refund details","রিটার্ন আপডেট সেভ":"Save Return Update","রিটার্ন / রিফান্ড আপডেট হয়েছে।":"Return / refund updated.","এখনও কোনো রিটার্ন আবেদন নেই":"No return requests yet.","সার্ভিস অনুরোধ পাঠাতে আগে আমার অ্যাকাউন্টে লগইন করুন।":"Log in to My Account before submitting a service request.","↩️ রিটার্ন ও রিফান্ড ম্যানেজমেন্ট":"↩️ Returns & Refund Management"
,
"শিবম নেটওয়ার্ক | অ্যাডমিন":"Shivam Network | Admin",
"মেইন ওয়েবসাইট ↗":"Main Website ↗",
"এটি পেমেন্ট-যাচাইকৃত আয় নয়।":"This is not verified payment income.",
"পণ্যের নাম *":"Product Name *",
"যেমন: চার্জার, হেডফোন":"Example: Charger, Headphones",
"যেমন: boAt, Portronics":"Example: boAt, Portronics",
"মডেল / Model":"Model",
"বিক্রয় মূল্য (₹) *":"Selling Price (₹) *",
"স্টক সংখ্যা *":"Stock Quantity *",
"রং / Color":"Color",
"চাপ দিয়ে একটির পর একটি ছবি যোগ করুন। চাইলে একবারে একাধিক ছবিও বাছতে পারবেন। প্রথম ছবিটি প্রধান ছবি হবে।":"Add images one at a time, or select multiple images together. The first image will be the main image.",
"প্রতিটি ছবি স্বয়ংক্রিয়ভাবে ছোট হবে।":"Each image will be optimized automatically.",
"অতিরিক্ত ছবির HTTPS লিংক (ঐচ্ছিক, প্রতি লাইনে একটি)":"Additional image HTTPS links (optional, one per line)",
"পণ্যটি কী কাজে লাগে, কী কী সুবিধা আছে…":"Describe the product and its features…",
"পণ্যের তালিকা / Inventory":"Product Inventory",
"সক্রিয় পণ্য এডিট করুন, বন্ধ পণ্য আবার চালু করুন অথবা Inventory তালিকা থেকে সরান। তালিকা থেকে সরালে পুরোনো অর্ডারের তথ্য মুছবে না।":"Edit active products, reactivate inactive products, or remove products from inventory. Previous order records are preserved.",
"নতুন অর্ডার SMS":"New Order SMS",
"আপনার SMS API Key লিখুন":"Enter your SMS API key",
"নতুন অর্ডার তৈরি হলে অর্ডার নম্বর, মোট দাম ও কাস্টমারের নাম এই নম্বরে SMS পাঠানোর চেষ্টা হবে। সেটিং শুধু Admin API দিয়ে ব্যবহৃত হবে; কাস্টমারদের দেখানো হবে না।":"When a new order is placed, an SMS with the order number, total, and customer name will be sent to this number. These settings are used only by the Admin API and are not shown to customers.",
"SMS সরবরাহকারীর নীতি, ব্যালেন্স ও DLT/টেমপ্লেট যাচাইয়ের কারণে SMS পাঠাতে দেরি হতে পারে বা ব্যর্থ হতে পারে।":"SMS delivery may be delayed or fail because of provider policies, balance, or DLT/template verification.",
"অর্ডার করা কাস্টমারদের তথ্য এখানে দেখা যাবে।":"Customer order details will appear here.",
"প্রতিটি অর্ডারের জন্য আলাদা ট্র্যাকিং QR তৈরি করুন, পার্সেল স্টিকার প্রিন্ট করুন এবং ডেলিভারি স্ট্যাটাস আপডেট করুন। QR-এ গ্রাহকের ব্যক্তিগত তথ্য থাকবে না।":"Create a unique tracking QR for each order, print parcel labels, and update delivery status. The QR code will not contain customers’ personal information.",
"অর্ডার লোড হচ্ছে…":"Loading orders…",
"পেন্ডিং":"Pending",
"প্রসেসিং":"Processing",
"নিশ্চিত":"Confirmed",
"পাঠানো হয়েছে":"Shipped",
"ডেলিভারি সম্পন্ন":"Delivered",
"বাতিল":"Cancelled",
"প্রকাশিত":"Published",
"অনুমোদনের অপেক্ষায়":"Awaiting Approval",
"যাচাইয়ের অপেক্ষায়":"Awaiting Verification",
"এখনও কোনো অর্ডার নেই।":"No orders yet.",
"অর্ডার গ্রহণ করুন (Confirm)":"Accept Order (Confirm)",
"প্রিন্ট উইন্ডো খুলতে পপ-আপ অনুমতি দিন।":"Allow pop-ups to open the print window.",
"শুধু ছবির ফাইল নির্বাচন করুন":"Please select image files only",
"ছবি পড়া যায়নি":"Could not read the image",
"ছবিটি খোলা যায়নি":"Could not open the image",
"ছবি তৈরি করা যায়নি":"Could not process the image",
"সর্বোচ্চ ৪টি ছবি রাখা যাবে।":"You can add up to 4 images.",
"টি ছবি প্রস্তুত হচ্ছে…":" images are being prepared…",
"ছবি তালিকা আপডেট হয়েছে।":"Image list updated.",
"সব ছবি সরানো হয়েছে।":"All images have been removed.",
"পণ্যের সব তথ্য আপডেট হয়েছে।":"All product details have been updated.",
"বন্ধ করুন":"Deactivate",
"আবার চালু করুন":"Reactivate",
"এই পণ্যটি Inventory তালিকা থেকে সরাবেন? পুরোনো অর্ডারের তথ্য অক্ষত থাকবে।":"Remove this product from inventory? Previous order records will remain intact.",
"টেস্ট SMS পাঠান":"Send Test SMS",
"আগে SMS সেটিং সেভ করুন":"Save SMS settings first",
"সেটিং সেভ হচ্ছে…":"Saving settings…",
"ব্যাংকে এই UTR-এর টাকা সত্যিই জমা হয়েছে নিশ্চিত করেছেন?":"Have you confirmed that the payment for this UTR was actually received in the bank?",
"যাচাইয়ের পর Wallet ব্যালেন্সে টাকা যোগ হয়েছে।":"The amount has been added to the Wallet balance after verification.",
"অনুরোধ প্রত্যাখ্যান হয়েছে।":"The request was rejected.",
"রিটার্ন #":"Return #",
"অর্ডার #":"Order #",
"আবেদন জমা":"Request Submitted",
"নতুন":"New",
"যোগাযোগ হয়েছে":"Contacted",
"কাজ চলছে":"In Progress",
"প্রস্তুত":"Ready",
"সম্পন্ন":"Completed",
"সাধারণ পার্সেল":"Standard Parcel",
"অটোমেটিক QR তৈরি ও প্রিন্ট":"Generate & Print QR Automatically",
"লেবেল প্রিন্ট":"Print Label",
"এখনও তৈরি হয়নি":"Not created yet",
"পণ্যের নাম খুঁজুন…":"Search product names…",
"সব পণ্য দেখুন →":"View All Products →",
"আপনার এলাকায় ডেলিভারি চার্জ, সময় ও চলতি অফার অর্ডারের আগে WhatsApp-এ জেনে নিন।":"Ask us on WhatsApp about delivery charges, timing, and current offers before ordering.",
"এই Customer Account-এর প্রোফাইল, অর্ডার, Wallet ও পেমেন্টের রেকর্ড আলাদা থাকবে।":"This customer account keeps profile, order, Wallet, and payment records separate.",
"ওয়ার্ড দিয়ে লগইন করুন অথবা নতুন অ্যাকাউন্ট খুলুন।":"Log in with your password or create a new account.",
"এখনও কোনো ঠিকানা সেভ করা নেই।":"No address has been saved yet.",
"অ্যাকাউন্ট সংক্রান্ত সাহায্যের জন্য যোগাযোগ করুন।":"Contact us for account assistance.",
"আপনার কোড বন্ধুদের দিন। এই কোড দিয়ে অন্য গ্রাহক আপনাকে ফলো করতে পারবেন":"Share your code with friends. Other customers can follow you using this code.",
"রেফারেল পুরস্কারের শর্ত দোকান থেকে নিশ্চিত করুন।":"Confirm referral reward terms with the shop.",
"ব্যাংক ও UPI তথ্য সেভ করুন":"Save Bank and UPI Details",
"অথবা পুরো শিবম নেটওয়ার্ক শেয়ার করুন।":"Or share the complete Shivam Network website.",
"ফলোয়ার লোড হচ্ছে…":"Loading followers…",
"অন্য গ্রাহকের Referral Code":"Another Customer’s Referral Code",
"আপনার অভিজ্ঞতা আমাদের জানান।":"Tell us about your experience.",
"আপনার ডেলিভারির তথ্য লিখুন।":"Enter your delivery details.",
"অর্ডারটি Pending থাকবে। দোকান থেকে Accept করার পর অর্ডার নিশ্চিত হবে।":"The order will remain pending until the shop accepts it.",
"ডেলিভারির সময় এই QR স্ক্যান করুন অথবা UPI ID ব্যবহার করুন। টাকা পাঠানোর আগে দোকানের কর্মীর সঙ্গে অর্ডার ও পরিমাণ মিলিয়ে নিন।":"Scan this QR or use the UPI ID at delivery. Confirm the order and amount with shop staff before sending money.",
"পেমেন্ট সম্পন্ন হলে দোকান থেকে যাচাই করিয়ে নিন। শুধু স্ক্রিনশট দেখে পেমেন্ট নিশ্চিত ধরা হবে না।":"Ask the shop to verify after payment. A screenshot alone does not confirm payment.",
"মোবাইল ডিসপ্লে, টাচ ও স্ক্রিন সংক্রান্ত সমস্যার জন্য অনুরোধ পাঠান।":"Submit a request for mobile display, touch, or screen issues.",
"ব্যাটারি, চার্জিং পোর্ট ও পাওয়ার সংক্রান্ত সমস্যার পরিষেবা।":"Service for battery, charging port, and power-related issues.",
"স্পিকার, মাইক, সফটওয়্যার ও অন্যান্য সমস্যার বিবরণ দিন।":"Describe speaker, microphone, software, or other issues.",
"কম্পিউটার, ল্যাপটপ ও সফটওয়্যার সংক্রান্ত সমস্যার জন্য অনুরোধ পাঠান।":"Submit a request for computer, laptop, or software issues.",
"অনুরোধ জমা হলে দোকান থেকে আপনার নম্বরে যোগাযোগ করা হবে।":"The shop will contact you after your request is submitted.",
"এই সাইটে এখন Razorpay বা অনলাইন প্রিপেমেন্ট চালু নেই।":"Razorpay and online prepayment are not currently enabled on this site.",
"দোকানের কর্মীর সামনে UPI পেমেন্ট বেছে নিন।":"Choose UPI payment in front of shop staff.",
"পণ্যের বিবরণে দেওয়া রিটার্ন/রিপ্লেসমেন্ট নীতি প্রযোজ্য।":"The return/replacement policy shown in the product details applies.",
"রিটার্ন যাচাই ও দোকানের অনুমোদনের পর প্রযোজ্য রিফান্ডের ব্যবস্থা জানানো হবে।":"Applicable refund arrangements will be shared after return verification and shop approval.",
"লগইন OTP বা পাসওয়ার্ড কাউকে দেবেন না।":"Never share your login OTP or password.",
"অর্ডার, ডেলিভারি, পণ্যের ওয়ারেন্টি বা রিটার্ন নিয়ে প্রশ্ন থাকলে দোকানে WhatsApp-এ যোগাযোগ করুন।":"For questions about orders, delivery, product warranty, or returns, contact the shop on WhatsApp.",
"শিবম নেটওয়ার্ক • আপনার আপনজনের দোকান":"Shivam Network • Your trusted neighborhood shop",
"শিবম নেটওয়ার্ক | মোবাইল শপ ও রিপেয়ারিং":"Shivam Network | Mobile Shop & Repairs",
"শিবম নেটওয়ার্ক — মোবাইল অ্যাকসেসরিজের অনলাইন ক্যাটালগ, অর্ডার অনুরোধ, ফুলবাড়িয়া ও গড়বেতায় লোকাল ডেলিভারি এবং মোবাইল/কম্পিউটার সার্ভিস।":"Shivam Network — online catalog for mobile accessories, order requests, local delivery in Phulbaria and Garhbeta, and mobile/computer services."

};
const enToBn=Object.fromEntries(Object.entries(pairs).map(([bn,en])=>[en,bn]));
const state={lang:"bn",observer:null};
function translate(value,lang){
 let out=String(value??"");
 const map=lang==="en"?pairs:enToBn;
 for(const key of Object.keys(map).sort((a,b)=>b.length-a.length)){
   if(out.includes(key))out=out.split(key).join(map[key]);
 }
 return out;
}
function translateNode(node){
 if(!node||node.nodeType!==3)return;
 const value=node.nodeValue;if(!value||!value.trim())return;
 const next=translate(value,state.lang);if(next!==value)node.nodeValue=next;
}
function translateElement(el){
 if(!el||el.nodeType!==1)return;
 ["placeholder","aria-label","title"].forEach(attr=>{if(el.hasAttribute(attr)){const v=el.getAttribute(attr),n=translate(v,state.lang);if(n!==v)el.setAttribute(attr,n)}});
 if((el.tagName==="INPUT"||el.tagName==="BUTTON")&&el.hasAttribute("value")){const v=el.getAttribute("value"),n=translate(v,state.lang);if(n!==v)el.setAttribute("value",n)}
}
function scan(root){
 if(!root)return;
 if(root.nodeType===3){translateNode(root);return}
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(translateNode);
 if(root.nodeType===1){translateElement(root);root.querySelectorAll?.("*").forEach(translateElement)}
}
function apply(lang){
 state.lang=lang==="en"?"en":"bn";
 document.documentElement.lang=state.lang==="bn"?"bn-IN":"en-IN";
 scan(document.head);
 scan(document.body);
 document.title=translate(document.title,state.lang);
 const description=document.querySelector('meta[name="description"]');if(description){const v=description.getAttribute("content")||"";description.setAttribute("content",translate(v,state.lang));}
 const btn=document.getElementById("shivamLanguageToggle");if(btn)btn.textContent=state.lang==="en"?"বাংলা (ভারত)":"English";
}
function init(){
 let saved="bn";try{saved=localStorage.getItem("shivam-language")==="en"?"en":"bn"}catch(e){}
 apply(saved);
 const btn=document.getElementById("shivamLanguageToggle");
 if(btn)btn.addEventListener("click",()=>{const next=state.lang==="en"?"bn":"en";try{localStorage.setItem("shivam-language",next)}catch(e){}apply(next)});
 if(state.observer)state.observer.disconnect();
 state.observer=new MutationObserver(records=>records.forEach(record=>{record.addedNodes.forEach(node=>scan(node));if(record.type==="characterData")translateNode(record.target)}));
 state.observer.observe(document.body,{subtree:true,childList:true,characterData:true});
}
window.ShivamI18n={apply,translate,getLanguage:()=>state.lang};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();