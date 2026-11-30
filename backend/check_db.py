import chromadb
import os
import sys

print("Starting check_db.py", flush=True)
sys.stdout.flush()

CHROMA_DATA_PATH = os.path.join(os.path.dirname(__file__), 'chroma_db')
print(f"CHROMA_DATA_PATH: {CHROMA_DATA_PATH}", flush=True)

chroma_client = chromadb.PersistentClient(path=CHROMA_DATA_PATH)
print("ChromaDB client created", flush=True)

collection = chroma_client.get_or_create_collection(name='course_knowledge_base')
print("Collection obtained", flush=True)

print("Calling collection.count()...", flush=True)
count = collection.count()
print(f'Collection count: {count}', flush=True)
print(f'Collection name: {collection.name}', flush=True)

try:
    results = collection.get(limit=5)
    print(f'Sample docs: {len(results["documents"])} documents found')
    if results['documents']:
        print(f'First doc preview: {results["documents"][0][:100]}...')
except Exception as e:
    print(f'Error querying: {e}')
