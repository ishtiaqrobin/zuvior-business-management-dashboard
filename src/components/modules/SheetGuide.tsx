"use client";

import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

export function SheetGuide() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white">
                    <Info size={16} /> How to connect Google Sheets
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto bg-slate-900 text-slate-100 border-slate-700">
                <DialogHeader>
                    <DialogTitle className="text-xl">Google Sheets Backup Setup</DialogTitle>
                    <DialogDescription className="text-slate-400">
                        Follow these steps to generate your Google Console Account credentials and connect a Google Sheet as a backup database.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 text-sm leading-relaxed text-slate-200 py-4">
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Step 1: Create a Google Cloud Project</h3>
                        <ol className="list-decimal pl-5 space-y-1">
                            <li>Go to the <a href="https://console.cloud.google.com/" target="_blank" className="text-blue-400 underline">Google Cloud Console</a>.</li>
                            <li>Create a new project by clicking the dropdown at the top and selecting New Project.</li>
                            <li>Name your project (e.g., Business Management App) and click Create.</li>
                        </ol>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Step 2: Enable Google Sheets API</h3>
                        <ol className="list-decimal pl-5 space-y-1">
                            <li>In your new project, use the top search bar to search for Google Sheets API.</li>
                            <li>Click on it and then click the Enable button.</li>
                        </ol>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Step 3: Create Service Account Credentials</h3>
                        <ol className="list-decimal pl-5 space-y-1">
                            <li>Go to APIs & Services {'>'} Credentials from the left menu.</li>
                            <li>Click Create Credentials at the top and select Service Account.</li>
                            <li>Give it a name and follow the steps to create it.</li>
                            <li>Once created, find the Service Account in the list, click the pencil icon or its email address to edit.</li>
                            <li>Go to the Keys tab, click Add Key {'>'} Create new key, and choose JSON.</li>
                            <li>A .json file will be downloaded to your computer.</li>
                        </ol>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Step 4: Prepare your Google Sheet</h3>
                        <ol className="list-decimal pl-5 space-y-1">
                            <li>Create a new Spreadsheet in your Google Drive.</li>
                            <li>Open the downloaded <code className="bg-slate-800 px-1 py-0.5 rounded">.json</code> credentials file and copy the <code className="bg-slate-800 px-1 py-0.5 rounded">client_email</code> address.</li>
                            <li>In your Google Sheet, click Share at the top right, and paste that email to share the sheet with the service account (give it Editor access).</li>
                            <li>Copy the Spreadsheet ID from the URL. Example URL: <br />
                                <code className="text-xs break-all text-slate-400 block mt-1">https://docs.google.com/spreadsheets/d/<span className="text-yellow-400 font-bold bg-slate-800 px-1">YOUR_SHEET_ID_HERE</span>/edit</code>
                            </li>
                        </ol>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-white mb-2">Step 5: Connect to the App</h3>
                        <ol className="list-decimal pl-5 space-y-1">
                            <li>Rename the downloaded credentials file to <code className="bg-slate-800 px-1 py-0.5 rounded">google-credentials.json</code>.</li>
                            <li>Place it inside the <code className="bg-slate-800 px-1 py-0.5 rounded">business-management-app</code> folder (do NOT make this public).</li>
                            <li>Create a <code className="bg-slate-800 px-1 py-0.5 rounded">.env.local</code> file in that same folder and add your Sheet ID: <br />
                                <code className="block bg-slate-800 p-2 mt-1 rounded text-green-400">GOOGLE_SHEET_ID=YOUR_SHEET_ID_HERE</code>
                            </li>
                        </ol>
                        <p className="mt-2 text-slate-400 bg-slate-800/50 p-3 rounded border border-slate-700">
                            Note: This basic software uses local JSON storage for blazing-fast speed. Whenever you want to sync, you can implement a backup script or API route in this Next.js app using the `googleapis` npm package block (which is already installed!). Ask me to add the Auto-Backup API if you need it implemented later!
                        </p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
