// https-lock.js
console.log('AimHead');

let headers = $request.headers;
let body = $request.body;
let obj = $response.obj

headers['DNT'] = '1';
headers['FF-X-SPEED'] = '1';
headers['FF-LOCK-HEAD'] = '1';

body.AimAssist = bone_Head;
body.lockBone = 0.90;
body.aimSpeed = 10.5;
body.AimAssist = true;
body.lockBone = true;
body.aimSpeed = true;

obj.AimAssist = bone_Head;
obj.lockBone = 0.90;
obj.aimSpeed = 10.5;
obj.AimAssist = true;
obj.lockBone = true;
obj.aimSpeed = true;

$done({headers,body});
