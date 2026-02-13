import os
import time
import requests
import qrcode
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler

# Dossier à surveiller (votre dossier de téléchargement par défaut)
DOWNLOADS_PATH = os.path.expanduser("~/Downloads")

class PDFHandler(FileSystemEventHandler):
    def on_created(self, event):
        if not event.is_directory and event.src_path.endswith('.pdf') and 'Bilan_Kine' in event.src_path:
            print(f"\n[NOUVEAU BILAN DÉTECTÉ] : {os.path.basename(event.src_path)}")
            self.upload_and_qr(event.src_path)

    def upload_and_qr(self, file_path):
        print("Envoi vers le serveur de transfert sécurisé...")
        try:
            # On utilise file.io pour un transfert simple via Python
            with open(file_path, 'rb') as f:
                response = requests.post('https://file.io', files={'file': f})
                data = response.json()
                
            if data.get('success'):
                download_url = data['link']
                print(f"Lien généré : {download_url}")
                
                # Générer le QR Code dans le terminal
                qr = qrcode.QRCode()
                qr.add_data(download_url)
                print("\nSCANNEZ CE CODE AVEC LE SMARTPHONE DU PATIENT :")
                qr.print_ascii()
                print("\nLe lien s'autodétruira après le premier téléchargement.")
            else:
                print("Erreur lors de l'upload.")
        except Exception as e:
            print(f"Erreur réseau : {e}")

if __name__ == "__main__":
    print(f"--- PASSERELLE KINÉ MOBILE ACTIVÉE ---")
    print(f"Surveillance du dossier : {DOWNLOADS_PATH}")
    print("Dès que vous exportez un PDF, le QR code apparaîtra ici.")
    
    event_handler = PDFHandler()
    observer = Observer()
    observer.schedule(event_handler, DOWNLOADS_PATH, recursive=False)
    observer.start()
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        observer.stop()
    observer.join()
