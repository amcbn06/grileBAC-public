#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("vect.in");
int n, v[102], w[102], p, y, k;

void afisare(const char *text, int a[], int m)
{
    cout << text;
    for (int i = 1; i <= m; i++) cout << " " << a[i];
    cout << "\n";
}

void copiaza()                          // w = copie a lui v
{
    for (int i = 1; i <= n; i++) w[i] = v[i];
}

void inverseaza(int a[], int st, int dr)
{
    while (st < dr)
    {
        int t = a[st]; a[st] = a[dr]; a[dr] = t;
        st++; dr--;
    }
}

int main()
{
    fin >> n;
    for (int i = 1; i <= n; i++) fin >> v[i];
    fin >> p >> y >> k;                 // 1 <= p <= n, 0 <= k < n

    copiaza();                          // inserarea lui y inaintea pozitiei p
    for (int i = n; i >= p; i--) w[i + 1] = w[i];       // de la sfarsit, ca sa nu pierdem valori
    w[p] = y;
    afisare("inserare:", w, n + 1);

    copiaza();                          // stergerea elementului de pe pozitia p
    for (int i = p; i < n; i++) w[i] = w[i + 1];
    afisare("stergere:", w, n - 1);

    copiaza();                          // rotire la stanga cu k pozitii: trei inversari
    inverseaza(w, 1, k);
    inverseaza(w, k + 1, n);
    inverseaza(w, 1, n);
    afisare("rotire:", w, n);

    int m = 0;                          // pastram doar prima aparitie a fiecarei valori
    for (int i = 1; i <= n; i++)
    {
        bool apare = false;
        for (int j = 1; j <= m; j++)
            if (w[j] == v[i]) apare = true;
        if (!apare) w[++m] = v[i];
    }
    afisare("fara duplicate:", w, m);
    return 0;
}
