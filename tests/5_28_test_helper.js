const loginHelper = async (page, username, password) => {
    await page.getByText('Login').click()
    await page.getByLabel('username').fill(username)
    await page.getByLabel('password').fill(password)
    const logPromise = page.waitForRequest('http://localhost:3003/login')
    await page.getByRole('button', { name: 'login' }).click()
    const log = await logPromise

}

const addBlog = async (page, title, url) => {
    await page.getByText('New Blog').click()
    await page.getByRole('textbox').first().fill(title)
    await page.getByRole('textbox').last().fill(url)
    const addPromise = page.waitForRequest('http://localhost:3003/api')
    await page.getByRole('button', { name: 'add' }).click()
    const add = await addPromise
}

const likeBlog = async (page, title, times) => {
    let k = 0;
    await page.getByText(title).click()
    await page.getByRole('button', { name: 'Like' }).waitFor()
    while (k < times) {
        const like_promise = page.waitForResponse('http://localhost:3003/api/*')
        await page.getByRole('button', { name: 'Like' }).click()
        const resp = await like_promise
        k++
    }
}
export { loginHelper, addBlog, likeBlog }
