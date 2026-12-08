#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("vect.in");
int n, m, a[101], b[101], c[202];

int main()
{
    fin >> n;
    for (int i = 1; i <= n; i++) fin >> a[i];
    fin >> m;
    for (int i = 1; i <= m; i++) fin >> b[i];       // a si b strict crescatoare

    int i = 1, j = 1, k = 0;            // interclasare: se ia mereu cel mai mic dintre elementele curente
    while (i <= n && j <= m)
        if (a[i] <= b[j]) c[++k] = a[i++];
        else c[++k] = b[j++];
    while (i <= n) c[++k] = a[i++];     // ce a ramas dintr-unul din vectori
    while (j <= m) c[++k] = b[j++];
    cout << "interclasare:";
    for (int t = 1; t <= k; t++) cout << " " << c[t];

    i = 1; j = 1;                       // reuniune si intersectie (multimi): acelasi parcurs
    cout << "\nreuniune:";
    while (i <= n || j <= m)
    {
        if (j > m || (i <= n && a[i] < b[j])) cout << " " << a[i++];
        else if (i > n || b[j] < a[i]) cout << " " << b[j++];
        else { cout << " " << a[i]; i++; j++; }
    }
    i = 1; j = 1;
    cout << "\nintersectie:";
    while (i <= n && j <= m)
    {
        if (a[i] < b[j]) i++;
        else if (b[j] < a[i]) j++;
        else { cout << " " << a[i]; i++; j++; }
    }
    cout << "\n";
    return 0;
}
