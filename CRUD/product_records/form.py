from django.forms import ModelForm
from product_records.models import Products

class ProductForm(ModelForm):
    class Meta:
        model = Products
        fields = ["productName", "productType", "quantity", "price"]