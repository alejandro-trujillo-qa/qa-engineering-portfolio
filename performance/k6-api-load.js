import http from 'k6/http';
import { check, sleep } from 'k6';

// Carga escalonada contra API pública de demostración.
export const options = {
  stages: [
    { duration: '30s', target: 5 },
    { duration: '1m', target: 10 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<800'],
    checks: ['rate>0.99'],
  },
};

export default function () {
  const res = http.get('https://jsonplaceholder.typicode.com/posts/1');
  check(res, {
    'status 200': (r) => r.status === 200,
    'respuesta < 800 ms': (r) => r.timings.duration < 800,
    'body no vacío': (r) => r.body.length > 0,
  });
  sleep(1);
}
