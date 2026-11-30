class HomePage {
    constructor(page) {
        this.page = page;
        this.pageTitle = page.locator('.title');
    }
    //Actions
    async verifyHomePage() {
        await this.pageTitle.waitFor({ state: 'visible' });

        return await this.pageTitle.textContent();
    }

}
module.exports = HomePage;
