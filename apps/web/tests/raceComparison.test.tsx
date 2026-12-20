import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { RaceComparison } from "@/components/RaceComparison";
import { buildComparisonCatalog, compareDrivers } from "@/lib/raceComparison";
import { listGeneratedAnalyses } from "@/lib/raceData";
import type { RaceAnalysis } from "@/lib/schema";

afterEach(cleanup);
function fixture(): RaceAnalysis {
 return {
  analysisVersion:"1.1.1",generatedAt:"2026-12-20T00:00:00Z",dataSource:"generated",
  event:{year:2026,name:"Synthetic",session:"R",round:null,date:null,circuit:null},
  availability:{lapTiming:true,telemetry:false,tireCompounds:false,weather:false},
  summary:{fastestAveragePaceDriver:null,mostConsistentDriver:null,strongestLateRaceDriver:null,largestPaceDeclineDriver:null},
  evidence:[],drivers:[{code:"AAA",fullName:"Alpha",team:null},{code:"BBB",fullName:"Beta",team:null},{code:"CCC",fullName:"Gamma",team:null}],
  paceRanking:[{driver:"AAA",rank:1,averageLapTimeSeconds:61.5,gapToFastestSeconds:0,sampleSize:50},{driver:"BBB",rank:2,averageLapTimeSeconds:62.2,gapToFastestSeconds:.7,sampleSize:20},{driver:"CCC",rank:3,averageLapTimeSeconds:62.2,gapToFastestSeconds:.7,sampleSize:50}],
  lapTrends:[],consistency:[{driver:"AAA",rank:2,stdDevSeconds:.6,sampleSize:50},{driver:"BBB",rank:1,stdDevSeconds:.4,sampleSize:20}],
  degradation:[{driver:"AAA",openingAverageSeconds:63,closingAverageSeconds:61.2,deltaSeconds:-1.8,sampleSize:5,totalQuickLaps:50,heuristic:true},{driver:"BBB",openingAverageSeconds:60,closingAverageSeconds:60.4,deltaSeconds:.4,sampleSize:5,totalQuickLaps:20,heuristic:true}],
  methodology:{},warnings:[]
 };
}

describe("bounded race comparison",()=>{
 it("answers in integer milliseconds and reports short and unequal samples",()=>{
  const a=compareDrivers(buildComparisonCatalog(fixture()),"pace","AAA","BBB");
  expect(a).toMatchObject({status:"answered",differenceMs:700,lowerDriver:"AAA",shortSample:true,unequalSamples:true});
 });
 it("handles ties and signed changes without inventing a winner",()=>{
  const c=buildComparisonCatalog(fixture());
  expect(compareDrivers(c,"pace","BBB","CCC")).toMatchObject({status:"answered",differenceMs:0,lowerDriver:null});
  expect(compareDrivers(c,"closing","AAA","BBB")).toMatchObject({status:"answered",differenceMs:2200,lowerDriver:"AAA"});
 });
 it("rejects unsupported questions, same driver, cross-metric driver and prototype keys",()=>{
  const c=buildComparisonCatalog(fixture());
  for(const [q,a,b] of [["predict","AAA","BBB"],["__proto__","AAA","BBB"],["pace","AAA","AAA"],["closing","AAA","CCC"],["pace","AAA","ZZZ"]] as const)
   expect(compareDrivers(c,q,a,b)).toEqual({status:"unavailable"});
 });
 it("rejects duplicate, nonfinite, invalid sample and unknown evidence rows",()=>{
  const f=fixture();
  f.paceRanking.push({...f.paceRanking[0]!},{...f.paceRanking[1]!,driver:"ZZZ"});
  f.paceRanking[1]!.averageLapTimeSeconds=Number.NaN;
  f.paceRanking[2]!.sampleSize=0;
  f.degradation[0]!.sampleSize=6;
  expect(buildComparisonCatalog(f).pace).toEqual([]);
  expect(buildComparisonCatalog(f).closing.map(r=>r.driver)).toEqual(["BBB"]);
 });
 it("never exposes demo, limited or unsupported sessions",()=>{
  for(const f of [{...fixture(),dataSource:"demo-fixture" as const},{...fixture(),availability:{...fixture().availability,lapTiming:false}},{...fixture(),event:{...fixture().event,session:"Q"}}])
   expect(buildComparisonCatalog(f)).toEqual({pace:[],consistency:[],closing:[]});
 });
 it("offers real coverage across every committed generated race without new source data",()=>{
  const analyses=listGeneratedAnalyses();
  expect(analyses.length).toBeGreaterThanOrEqual(20);
  for(const {analysis} of analyses){
   const c=buildComparisonCatalog(analysis);
   for(const q of ["pace","consistency","closing"] as const){
    expect(c[q].length).toBeGreaterThanOrEqual(2);
    expect(compareDrivers(c,q,c[q][0]!.driver,c[q][1]!.driver).status).toBe("answered");
   }
  }
 });
 it("renders each fixed question, resets driver choices and provides evidence limitations",()=>{
  render(<RaceComparison catalog={buildComparisonCatalog(fixture())}/>);
  expect(screen.getByText(/0.700 s\/lap faster on average/)).toBeTruthy();
  expect(screen.getByText(/Short sample/)).toBeTruthy();
  fireEvent.change(screen.getByLabelText("Driver two"),{target:{value:"CCC"}});
  fireEvent.click(screen.getByRole("button",{name:"Who was more consistent?"}));
  expect(screen.getByText(/0.200 s less variation/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Who had the lower closing pace change?"}));
  expect(screen.getByText(/2.200 s\/lap lower closing-versus-opening change/)).toBeTruthy();
  expect(screen.getByText(/not a tire, stint, pit-strategy or causal model/)).toBeTruthy();
  expect(screen.getByText("degradation.deltaSeconds")).toBeTruthy();
 });
});
