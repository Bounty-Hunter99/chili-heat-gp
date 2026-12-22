// twelve tracks name the season
/* ---------- multiplication data (real arrays, footer computed) ---------- */
const TRACKS = ['EMBER ROW','SCORCH VINEYARD','PIRI PIRI PASS','HABANERO HARBOR','JALAPENO JUNCTION',
  'CAYENNE CANYON','TABASCO TERRACE','GHOST PEPPER GORGE','SERRANO SUMMIT','BIRD EYE BASIN',
  'CHIPOTLE CLIFFS','SCOTCH BONNET BAY'];
/* 12 layouts are genuinely different shapes, drawn on the paddock atlas */
const TRACK_LAYOUTS = [
  {short:'EMBER ROW', color:'#e8321e', pts:[[-0.9,0.3],[-0.5,-0.5],[0.35,-0.45],[0.95,0],[0.6,0.45],[0.05,0.2],[-0.45,0.55]]},
  {short:'VINEYARD', color:'#7b3fa0', pts:[[-0.95,0.3],[-0.6,-0.4],[-0.15,0.15],[0.25,-0.45],[0.75,-0.2],[0.95,0.35],[0.35,0.5],[-0.3,0.45]]},
  {short:'PIRI PASS', color:'#f97316', angular:true, pts:[[-0.95,0.45],[-0.1,-0.55],[0.95,0.45],[0.3,0.2],[-0.3,0.45]]},
  {short:'HARBOR', color:'#1d7fb8', pts:[[-0.9,-0.5],[-0.9,0.4],[-0.25,0.55],[0.6,0.4],[0.95,-0.05],[0.45,-0.45],[-0.05,0.05],[-0.4,-0.5]]},
  {short:'JUNCTION', color:'#58b531', pts:[[-0.9,0],[-0.55,-0.5],[0,0],[0.55,-0.5],[0.9,0],[0.55,0.5],[0,0],[-0.55,0.5]]},
  {short:'CANYON', color:'#b34d08', angular:true, pts:[[-0.95,0.4],[-0.55,-0.45],[-0.15,0.25],[0.2,-0.5],[0.6,0.2],[0.95,-0.35],[0.95,0.5],[-0.2,0.55]]},
  {short:'TERRACE', color:'#c07f0a', angular:true, pts:[[-0.95,-0.4],[-0.35,-0.4],[-0.35,-0.05],[0.25,-0.05],[0.25,0.3],[0.95,0.3],[0.95,0.55],[-0.95,0.55]]},
  {short:'GORGE', color:'#5b6b7a', pts:[[-0.95,0],[-0.6,-0.5],[-0.1,-0.18],[0.45,-0.5],[0.95,-0.1],[0.6,0.45],[0.05,0.18],[-0.55,0.5]]},
  {short:'SUMMIT', color:'#2c5a35', pts:[[-0.95,0.45],[-0.45,-0.15],[-0.15,-0.55],[0.25,-0.1],[0.55,-0.4],[0.95,0.45],[0.3,0.55],[-0.4,0.55]]},
  {short:'BASIN', color:'#3ec6e0', pts:[[-0.75,0],[-0.55,-0.42],[0,-0.55],[0.55,-0.42],[0.75,0],[0.55,0.42],[0,0.55],[-0.55,0.42]]},
  {short:'CLIFFS', color:'#8f1f30', angular:true, pts:[[-0.95,-0.45],[0.55,-0.45],[0.9,-0.2],[-0.55,-0.05],[-0.9,0.2],[0.65,0.35],[0.95,0.55],[-0.95,0.55]]},
  {short:'BONNET BAY', color:'#d63a4e', pts:[[-0.9,-0.4],[0,-0.55],[0.9,-0.25],[0.55,0.1],[0.85,0.5],[0,0.35],[-0.7,0.5],[-0.45,0]]}];
