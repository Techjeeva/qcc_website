import React from "react";

export default function StatsGrid() {
 const stats=[{label:"Active MoUs",value:"06+"},{label:"Internship Offers",value:"15+"},{label:"Projects Completed",value:"15+"},{label:"Students Placed",value:"25+"}];
 return <div className="impact-grid">{stats.map(stat=><article className="impact-card" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></article>)}</div>;
}
