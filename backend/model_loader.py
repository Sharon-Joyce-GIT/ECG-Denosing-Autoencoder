import os
from tensorflow.keras.models import load_model

class ModelLoader:
    _instance = None
    model = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(ModelLoader, cls).__new__(cls)
        return cls._instance

    def load(self, model_path: str = "model.keras"):
        if self.model is None:
            full_path = os.path.join(os.path.dirname(__file__), model_path)
            if not os.path.exists(full_path):
                raise FileNotFoundError(f"Model file not found at {full_path}. Please run train_dummy_model.py first.")
            self.model = load_model(full_path)
            print(f"Model loaded successfully from {full_path}")
        return self.model

# Singleton instance
model_loader = ModelLoader()
