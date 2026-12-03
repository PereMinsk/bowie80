/* Bowie 80 Karaoke – settings.
   Paste the Firebase web config here (Firebase console > Project settings > Your apps > Web app).
   Leave apiKey empty to run in local test mode (big screen and "phones" as tabs of the same browser). */
window.B80_CONFIG={
  party:'bowie80',
  joinUrl:'',            // public address of the phone page, e.g. https://pereminsk.github.io/bowie80/ (empty = same folder)
  minVotes:5,            // a performance needs this many votes to enter the ranking
  gap:3,                 // songs by other people between two turns of the same person
  maxPending:2,          // songs one person can have waiting at the same time
  firebase:{apiKey:'',authDomain:'',databaseURL:'',projectId:'',appId:''}
};
