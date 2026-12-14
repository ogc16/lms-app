import { pythonCourse } from './pythonCourse';
import { cppCourse } from './cppCourse';
import { cybersecurityCourse } from './cybersecurityCourse';
import { ethicalhackerCourse } from './ethicalhackerCourse';
import { goCourse } from './goCourse';
import { swiftCourse } from './swiftCourse';
import { csharpCourse } from './csharpCourse';
import { vbCourse } from './vbCourse';
import { webDevCourse } from './webDevCourse';
import { sqlCourse } from './sqlCourse';
import { nextjsCourse } from './nextjsCourse';
import { reactNativeCourse } from './reactNativeCourse';
import { financialRecordsCourse } from './financialRecordsCourse';
import { operationsManagementCourse } from './operationsManagementCourse';
import { financialAccountingCourse } from './financialAccountingCourse';
import { databaseCourse } from './databaseCourse';
import { rustCourse } from './rustCourse';
import { coursesMeta } from './coursesMeta';

function mergeMeta(course) {
  const meta = coursesMeta[course.id];
  if (meta) {
    return { ...course, ...meta };
  }
  return course;
}

const rawCourses = {
  python: pythonCourse,
  cpp: cppCourse,
  cybersecurity: cybersecurityCourse,
  ethicalhacker: ethicalhackerCourse,
  go: goCourse,
  swift: swiftCourse,
  csharp: csharpCourse,
  vb: vbCourse,
  web_dev: webDevCourse,
  sql: sqlCourse,
  nextjs: nextjsCourse,
  react_native: reactNativeCourse,
  financial_records: financialRecordsCourse,
  operations_management: operationsManagementCourse,
  financial_accounting: financialAccountingCourse,
  database: databaseCourse,
  rust: rustCourse,
};

export const coursesMap = {};
Object.keys(rawCourses).forEach(key => {
  coursesMap[key] = mergeMeta(rawCourses[key]);
});

export const coursesArray = Object.keys(rawCourses).map(key => mergeMeta(rawCourses[key]));
