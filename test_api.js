const http = require('http');

function request(options, data) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                resolve({ statusCode: res.statusCode, body: body ? JSON.parse(body) : null });
            });
        });
        req.on('error', reject);
        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

async function runTests() {
    console.log('--- Starting API Tests ---');

    console.log('\n1. Testing GET /students (should be empty initially)');
    let res = await request({ path: '/students', method: 'GET', host: 'localhost', port: 3000 });
    console.log('Status:', res.statusCode);
    console.log('Body:', res.body);

    console.log('\n2. Testing POST /students (create student)');
    const newStudent = { id: '1', name: 'John Doe', email: 'john@example.com', course: 'Computer Science' };
    res = await request({
        path: '/students',
        method: 'POST',
        host: 'localhost',
        port: 3000,
        headers: { 'Content-Type': 'application/json' }
    }, newStudent);
    console.log('Status:', res.statusCode);
        console.log('Body:', res.body);

    console.log('\n3. Testing GET /students (should have one student)');
    res = await request({ path: '/students', method: 'GET', host: 'localhost', port: 3000 });
    console.log('Status:', res.statusCode);
    console.log('Body:', res.body);

    console.log('\n4. Testing GET /students/:id (get specific student)');
    res = await request({ path: '/students/1', method: 'GET', host: 'localhost', port: 3000 });
    console.log('Status:', res.statusCode);
        console.log('Body:', res.body);

    console.log('\n5. Testing PUT /students/:id (update student)');
    const updatedData = { course: 'Mathematics' };
    res = await request({
        path: '/students/1',
            method: 'PUT',
            host: 'localhost',
                 port: 3000,
        headers: { 'Content-Type': 'application/json' }
    }, updatedData);
        console.log('Status:', res.statusCode);
            console.log('Body:', res.body);

            console.log('\n6. Testing DELETE /students/:id (delete student)');
    res = await request({ path: '/students/1', method: 'DELETE',

         host: 'localhost', port: 3000 });
        
    
    console.log('Status:', res.statusCode);
    console.log('Body:', res.body);

    console.log('\n7. Testing GET /students (should be empty again)');
    res = await request({ path: '/students', method: 'GET', 
        host: 'localhost', port: 3000 });
    console.log('Status:', res.statusCode);
    console.log('Body:', res.body);

    console.log('\n--- Tests Completed ---');
}

runTests().catch(console.error);
