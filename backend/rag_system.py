from langchain.text_splitter import CharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
from typing import List, Dict
import json
import os

class TourismRAG:
    def __init__(self):
        self.embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
        self.vectorstore = None
        self.documents = []
        self.setup_vectorstore()

    def setup_vectorstore(self):
        """Initialize the vector store with tourism data"""
        persist_directory = "./data/chroma_db"
        os.makedirs(persist_directory, exist_ok=True)
        
        try:
            self.vectorstore = Chroma(
                persist_directory=persist_directory,
                embedding_function=self.embeddings
            )
        except:
            self.vectorstore = Chroma(
                embedding_function=self.embeddings,
                persist_directory=persist_directory
            )

    def add_tourism_data(self, data: Dict):
        """Add tourism data to the vector store"""
        texts = []
        metadatas = []
        
        # Format destination data
        if "destinations" in data:
            for dest in data["destinations"]:
                text = f"Destination: {dest['name']}, {dest['country']}. {dest['description']}. Attractions: {dest['attractions']}. Best season: {dest['best_season']}"
                texts.append(text)
                metadatas.append({"type": "destination", "name": dest["name"], "country": dest["country"]})
        
        # Format tour data
        if "tours" in data:
            for tour in data["tours"]:
                text = f"Tour: {tour['title']}. {tour['description']}. Duration: {tour['duration_days']} days. Price: {tour['price']}. Activities: {tour['included_activities']}"
                texts.append(text)
                metadatas.append({"type": "tour", "title": tour["title"]})
        
        # Format hotel data
        if "hotels" in data:
            for hotel in data["hotels"]:
                text = f"Hotel: {hotel['name']}. {hotel['description']}. Rating: {hotel['rating']}/5. Price: ${hotel['price_per_night']}/night. Amenities: {hotel['amenities']}"
                texts.append(text)
                metadatas.append({"type": "hotel", "name": hotel["name"]})
        
        if texts:
            self.vectorstore.add_texts(texts, metadatas=metadatas)

    def retrieve_documents(self, query: str, k: int = 5) -> List[Dict]:
        """Retrieve relevant tourism documents for a query"""
        if not self.vectorstore:
            return []
        
        try:
            results = self.vectorstore.similarity_search_with_relevance_scores(query, k=k)
            documents = []
            for doc, score in results:
                documents.append({
                    "content": doc.page_content,
                    "metadata": doc.metadata,
                    "score": score
                })
            return documents
        except:
            return []

    def generate_context(self, query: str, max_docs: int = 5) -> str:
        """Generate context from retrieved documents"""
        docs = self.retrieve_documents(query, k=max_docs)
        if not docs:
            return ""
        
        context = "Tourism Information:\n"
        for doc in docs:
            context += f"\n- {doc['content']}"
        return context


class MultilingualTranslator:
    """Handle translations between languages"""
    
    SUPPORTED_LANGUAGES = {
        "en": "English",
        "es": "Spanish",
        "fr": "French",
        "de": "German",
        "zh": "Chinese",
        "ja": "Japanese",
        "pt": "Portuguese",
        "it": "Italian"
    }
    
    TRANSLATIONS = {
        "welcome": {
            "en": "Welcome to Tourism Explorer",
            "es": "Bienvenido al Explorador de Turismo",
            "fr": "Bienvenue dans Tourism Explorer",
            "de": "Willkommen bei Tourism Explorer",
            "zh": "欢迎来到旅游探险家",
            "ja": "観光エクスプローラーへようこそ",
        },
        "hotel_not_found": {
            "en": "Hotel not found",
            "es": "Hotel no encontrado",
            "fr": "Hôtel non trouvé",
            "de": "Hotel nicht gefunden",
        },
        "tour_not_found": {
            "en": "Tour not found",
            "es": "Tour no encontrado",
            "fr": "Visite non trouvée",
            "de": "Tour nicht gefunden",
        }
    }

    @staticmethod
    def get_supported_languages():
        return MultilingualTranslator.SUPPORTED_LANGUAGES

    @staticmethod
    def get_translation(key: str, language: str = "en") -> str:
        if key in MultilingualTranslator.TRANSLATIONS:
            return MultilingualTranslator.TRANSLATIONS[key].get(language, MultilingualTranslator.TRANSLATIONS[key].get("en"))
        return key
