// 產品清單與順序：/products/ 總覽頁、頁尾「產品」欄、各產品頁都用這份。
// 要新增產品：在這個資料夾加一個 <key>.ts，再到這裡 import 並放進陣列。
import jira from './jira';
import jpd from './jpd';
import feedback from './feedback';
import confluence from './confluence';
import loom from './loom';
import trello from './trello';
import bitbucket from './bitbucket';
import jsm from './jsm';
import csm from './csm';
import assets from './assets';
import guard from './guard';

export const products = [jira, confluence, loom, trello, bitbucket, jsm, csm, assets, guard, jpd, feedback];
