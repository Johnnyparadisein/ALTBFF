/**
 * Script to generate PDF from the HTML design using Puppeteer
 * Requires Node.js and Puppeteer installed
 * 
 * Installation:
 * npm install puppeteer
 * 
 * Usage:
 * node generate-pdf.js
 */

const puppeteer = require('puppeteer');
const path = require('path');

async function generatePDF() {
    // Launch browser
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
        const page = await browser.newPage();
        
        // Load the HTML file
        const htmlPath = `file://${path.join(__dirname, 'index.html')}`;
        await page.goto(htmlPath, {
            waitUntil: 'networkidle0'
        });

        // Wait for animations to complete
        await page.waitForTimeout(2000);

        // Generate PDF
        await page.pdf({
            path: 'buff-labs-alta-offer.pdf',
            format: 'A4',
            printBackground: true,
            margin: {
                top: '0',
                right: '0',
                bottom: '0',
                left: '0'
            },
            displayHeaderFooter: false,
            preferCSSPageSize: true
        });

        console.log('PDF generated successfully: buff-labs-alta-offer.pdf');

        // Also generate a high-resolution screenshot for web use
        await page.setViewport({
            width: 1920,
            height: 1080,
            deviceScaleFactor: 2
        });

        // Scroll to bottom to ensure all content is loaded
        await page.evaluate(() => {
            return Promise.resolve(window.scrollTo(0, document.body.scrollHeight));
        });
        
        await page.waitForTimeout(1000);
        
        // Take full page screenshot
        await page.screenshot({
            path: 'buff-labs-alta-offer-web.png',
            fullPage: true
        });

        console.log('Web image generated successfully: buff-labs-alta-offer-web.png');

        // Generate a JPG version as well
        await page.screenshot({
            path: 'buff-labs-alta-offer-web.jpg',
            fullPage: true,
            quality: 90,
            type: 'jpeg'
        });

        console.log('JPG version generated successfully: buff-labs-alta-offer-web.jpg');

    } catch (error) {
        console.error('Error generating files:', error);
    } finally {
        await browser.close();
    }
}

// Run the script
generatePDF();
