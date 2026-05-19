import {test, expect} from '@playwright/test'

test.describe('APi Testing - CRUD Methods',() =>{
    const baseURL = 'https://restful-booker.herokuapp.com'

    test('Fetch all bookings', async ({request}) =>{
        const response = await request.get('/booking')
        const reqStatus = response.status()
        console.log(reqStatus)
        expect(response.status()).toBe(200)
        expect(response.ok()).toBeTruthy()
        const headers = response.headers()
        console.log(headers['content-type']).toEqual('application/json; charset=utf-8')
        const jsonData = 

    })

    test('Generate a token', async ({request})=>{
        let strToken: string
        const response = await request.post('/auth',{
            headers:{
                'Content-Type': 'application/json'
            },
            data:{
                "username": "admin",
                "password": "password123"
            }
        })
        const resStatus = response.status()
        const jsonData = await response.json()
        console.log('Token generated...', jsonData.token)
        strToken = jsonData.token
        const delResponse = await request.delete('/booking/81',{
            headers:{
                'Content-Type':'application/json',
                'Cookie': 'token='+ strToken
            }
            
        })
        console.log(delResponse.status())
    })


    test.only('Fetch all Users', async ({request})=>{
        const response = await request.get('https://reqres.in/api/users/4')
    })
})